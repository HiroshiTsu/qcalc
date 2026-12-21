# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,775、ページの関数の一番上の関数 1,564、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22180 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29910 | 734 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28967 | 647 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23553 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21924 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5007 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26822 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24970 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15757 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33336 | 202 | settings | 0520-settings.js |
| liquidPaint | 21010 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24190 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8599 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPlot | 12969 | 189 | sliders (1.15.0) | 0190-sliders.js |
| openPhysicsTool | 31614 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 20004 | 177 | 3D plot | 0300-3d-plot-2.js |
| build3d | 18338 | 176 | 3D plot | 0290-3d-plot-1.js |
| compute3d | 19097 | 164 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15980 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 20802 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30644 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28568 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 25275 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31372 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16544 | 141 | volume (3D graph) | 0260-volume.js |
| applyHistEdit | 10809 | 139 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| buildRevolution | 15504 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15259 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13626 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20476 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10957 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1471 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2461 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27052 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1369 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10332 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1478 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1967 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2202 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25448 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7756 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2426 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25576 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28841 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1475 | 45 | 2 | keepLine, releaseKept |
| histSel | 1451 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1480 | 7 | 2 | liveCell, liveCellOff |
| page | 1762 | 7 | 2 | setPage, settingsChanged |
| sugData | 11834 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35403 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1451 | 4 | 2 | closeNews, showNews |
| memory | 1453 | 4 | 2 | memAdd, memOp |
| fromBand | 1481 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 474 | 3 | 2 | ansAgain, ansBack |
| committing | 4984 | 3 | 2 | commit, commitWork |
| stopping | 4984 | 3 | 2 | commit, commitWork |
| skinTip | 35468 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1451 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1480 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1551 | 2 | 2 | autoFold, foldKeys |
| refitT | 630 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 708 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1451 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1479 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4984 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11296 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11834 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11834 | 1 | 2 | keepLine, updateSuggest |
| histImport | 34132 | 1 | 2 | clearHistImport, importHistory |
| S | 676 | 79 | 1 | openSettings |
| NF | 747 | 46 | 1 | applyNumFmt |
| commaMode | 747 | 36 | 1 | applyNumFmt |
| engineReady | 3029 | 11 | 1 | startEngine |
| ansNos | 1386 | 8 | 1 | setAnsNos |
| PRO | 956 | 6 | 1 | proChanged |
| keysFolded | 2011 | 6 | 1 | foldKeys |
| dualKeys | 1967 | 5 | 1 | applyDualKeys |
| histTouching | 1494 | 4 | 1 | histTouchEnd |
| rpnKeys | 1920 | 4 | 1 | buildKeypad |
| digitsSeen | 26267 | 4 | 1 | digitsMark |
| histReveal | 1484 | 3 | 1 | revealHistLine |
| pinch | 1611 | 3 | 1 | bindPinch |
| olderJob | 7756 | 3 | 1 | renderHistory |
| engineName | 33639 | 3 | 1 | startEngine |
| toastTimer | 311 | 2 | 1 | toast |
| ansFromPage | 484 | 2 | 1 | setAnsFromPage |
| liveRes | 1479 | 2 | 1 | showPreview |
| progEl | 2139 | 2 | 1 | progBand |
| previewTimer | 3029 | 2 | 1 | exprChanged |
| busyTimer | 4984 | 2 | 1 | commitWork |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 296 | 1 | — | 0020-helpers.js |
| trf | 299 | 1 | — | 0020-helpers.js |
| debounce | 304 | 1 | — | 0020-helpers.js |
| vibrate | 305 | 1 | — | 0020-helpers.js |
| own | 309 | 1 | — | 0020-helpers.js |
| toast | 314 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 327 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 332 | 4 | — | 0020-helpers.js |
| copyText | 338 | 4 | — | 0020-helpers.js |
| openUrl | 342 | 4 | — | 0020-helpers.js |
| manualLang | 356 | 1 | — | 0020-helpers.js |
| manualUrl | 357 | 1 | — | 0020-helpers.js |
| manualPdf | 358 | 1 | — | 0020-helpers.js |
| loadManual | 359 | 11 | — | 0020-helpers.js |
| openManualWeb | 371 | 4 | — | 0020-helpers.js |
| openManual | 376 | 13 | — | 0020-helpers.js |
| renderManual | 389 | 32 | — | 0020-helpers.js |
| manualGo | 421 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 490 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 608 | 1 | — | 0040-settings.js |
| clampText | 609 | 1 | — | 0040-settings.js |
| textFactor | 610 | 1 | — | 0040-settings.js |
| textScale | 611 | 1 | — | 0040-settings.js |
| histScale | 612 | 1 | — | 0040-settings.js |
| wrapMode | 620 | 1 | — | 0040-settings.js |
| wrapChars | 621 | 1 | — | 0040-settings.js |
| applyWrap | 622 | 5 | — | 0040-settings.js |
| applyTextSize | 631 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 647 | 5 | refitT | 0040-settings.js |
| setTextFactor | 654 | 8 | — | 0040-settings.js |
| saveSettings | 709 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 729 | 4 | — | 0050-number-format.js |
| localeFormat | 736 | 11 | — | 0050-number-format.js |
| groupLike | 754 | 14 | — | 0050-number-format.js |
| applyNumFmt | 769 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 791 | 13 | — | 0050-number-format.js |
| isDigit | 804 | 1 | — | 0050-number-format.js |
| ungroupDots | 810 | 4 | — | 0050-number-format.js |
| toInternal | 814 | 10 | — | 0050-number-format.js |
| toDisplay | 825 | 8 | — | 0050-number-format.js |
| mathSource | 836 | 13 | — | 0050-number-format.js |
| commaMath | 850 | 17 | — | 0050-number-format.js |
| decSign | 868 | 1 | — | 0050-number-format.js |
| digitSpaces | 880 | 20 | — | 0050-number-format.js |
| groupedRun | 903 | 11 | — | 0050-number-format.js |
| formatProblem | 915 | 29 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 957 | 8 | — | 0060-pro.js |
| proOffered | 965 | 1 | — | 0060-pro.js |
| hasPro | 966 | 1 | — | 0060-pro.js |
| proGate | 1037 | 6 | — | 0060-pro.js |
| maxPrecision | 1043 | 1 | — | 0060-pro.js |
| try3dLeft | 1053 | 4 | — | 0060-pro.js |
| can3d | 1057 | 1 | — | 0060-pro.js |
| may3d | 1059 | 1 | — | 0060-pro.js |
| open3dOk | 1061 | 6 | — | 0060-pro.js |
| startTry3d | 1067 | 6 | — | 0060-pro.js |
| endTry3d | 1074 | 7 | — | 0060-pro.js |
| showTry3d | 1081 | 1 | — | 0060-pro.js |
| trycadLeft | 1086 | 1 | — | 0060-pro.js |
| trycadMark | 1090 | 1 | — | 0060-pro.js |
| trycadWasOn | 1091 | 1 | — | 0060-pro.js |
| cadOk | 1092 | 12 | — | 0060-pro.js |
| endTrycad | 1104 | 6 | — | 0060-pro.js |
| left3d | 1112 | 6 | — | 0060-pro.js |
| reviewApi | 1142 | 4 | — | 0060-pro.js |
| reviewRec | 1146 | 1 | — | 0060-pro.js |
| installTime | 1154 | 6 | — | 0060-pro.js |
| reviewWhy | 1161 | 22 | — | 0060-pro.js |
| reviewMoment | 1184 | 6 | — | 0060-pro.js |
| askReview | 1190 | 6 | — | 0060-pro.js |
| reviewNote | 1196 | 1 | — | 0060-pro.js |
| noteUse | 1202 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1207 | 9 | — | 0060-pro.js |
| reviewDone | 1217 | 7 | — | 0060-pro.js |
| decimalsOnly | 1231 | 1 | — | 0060-pro.js |
| optsFor | 1232 | 4 | — | 0060-pro.js |
| addNotes | 1239 | 4 | — | 0060-pro.js |
| exactBeside | 1246 | 4 | — | 0060-pro.js |
| plainerForms | 1250 | 16 | — | 0060-pro.js |
| engineOpts | 1266 | 7 | — | 0060-pro.js |
| timeLimit | 1276 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1294 | 14 | — | 0070-history.js |
| histLineCheck | 1334 | 16 | — | 0070-history.js |
| validAnsNo | 1350 | 1 | — | 0070-history.js |
| histNoOf | 1368 | 1 | — | 0070-history.js |
| numberLines | 1371 | 6 | histNo | 0070-history.js |
| ansSkip | 1385 | 1 | — | 0070-history.js |
| setAnsNos | 1394 | 4 | ansNos | 0070-history.js |
| ansOf | 1400 | 13 | — | 0070-history.js |
| ansFollowHistory | 1415 | 12 | — | 0070-history.js |
| ansNowIndex | 1428 | 6 | — | 0070-history.js |
| saveHistoryNow | 1441 | 1 | — | 0070-history.js |
| trimHistory | 1444 | 6 | — | 0070-history.js |
| clip | 1456 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1505 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1511 | 1 | — | 0080-elements-1.js |
| histUser | 1512 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1513 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1539 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1554 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1565 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1587 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1593 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1612 | 1 | — | 0080-elements-1.js |
| pinchApply | 1615 | 9 | — | 0080-elements-1.js |
| freezeLong | 1628 | 9 | — | 0080-elements-1.js |
| thawLong | 1637 | 1 | — | 0080-elements-1.js |
| bindPinch | 1638 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1748 | 1 | — | 0080-elements-1.js |
| makeKey | 1787 | 44 | — | 0080-elements-1.js |
| bindPress | 1834 | 26 | — | 0080-elements-1.js |
| openVarPop | 1863 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1877 | 1 | — | 0080-elements-1.js |
| symPage | 1881 | 22 | — | 0080-elements-1.js |
| symFields | 1904 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1921 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 1969 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 1992 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 1993 | 12 | — | 0080-elements-1.js |
| foldKeys | 2012 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2028 | 35 | — | 0080-elements-1.js |
| setPage | 2063 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2076 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2089 | 9 | — | 0080-elements-1.js |
| progOn | 2109 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2110 | 4 | — | 0080-elements-1.js |
| progType | 2115 | 7 | — | 0080-elements-1.js |
| progInt | 2123 | 5 | — | 0080-elements-1.js |
| progParts | 2128 | 11 | — | 0080-elements-1.js |
| progBand | 2140 | 10 | progEl | 0080-elements-1.js |
| progSave | 2150 | 1 | — | 0080-elements-1.js |
| rpnClean | 2166 | 9 | — | 0080-elements-1.js |
| rpnItem | 2176 | 8 | — | 0080-elements-1.js |
| rpnLine | 2185 | 1 | — | 0080-elements-1.js |
| rpnFill | 2187 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2194 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2201 | 1 | — | 0080-elements-1.js |
| rpnSave | 2203 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2204 | 1 | — | 0080-elements-1.js |
| rpnKey | 2208 | 7 | — | 0080-elements-1.js |
| rpnArg | 2218 | 14 | — | 0080-elements-1.js |
| rpnWork | 2235 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2245 | 1 | — | 0080-elements-1.js |
| rpnTake | 2246 | 15 | — | 0080-elements-1.js |
| rpnOp | 2261 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2286 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2297 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2308 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2314 | 7 | — | 0080-elements-1.js |
| rpnShown | 2325 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2338 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2369 | 6 | — | 0080-elements-1.js |
| progRefresh | 2376 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2381 | 37 | progSeq | 0080-elements-1.js |
| offerUndo | 2427 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2432 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2450 | 8 | — | 0080-elements-1.js |
| tgt | 2462 | 1 | — | 0080-elements-1.js |
| targetChanged | 2463 | 1 | — | 0080-elements-1.js |
| boxSelected | 2465 | 1 | — | 0080-elements-1.js |
| insert | 2466 | 32 | — | 0080-elements-1.js |
| naturalKey | 2503 | 17 | — | 0080-elements-1.js |
| naturalMove | 2522 | 11 | — | 0080-elements-1.js |
| mlOn | 2540 | 1 | — | 0080-elements-1.js |
| mlLoad | 2541 | 10 | — | 0080-elements-1.js |
| mlSetup | 2552 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2581 | 1 | — | 0080-elements-1.js |
| mlFromField | 2584 | 12 | — | 0080-elements-1.js |
| mlChanged | 2597 | 12 | — | 0080-elements-1.js |
| mlTidy | 2612 | 5 | — | 0080-elements-1.js |
| mlWords | 2618 | 5 | — | 0080-elements-1.js |
| mlTeX | 2628 | 15 | — | 0080-elements-1.js |
| mlInsert | 2644 | 11 | — | 0080-elements-1.js |
| mlAction | 2656 | 9 | — | 0080-elements-1.js |
| action | 2665 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2755 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2873 | 14 | — | 0080-elements-1.js |
| autosize | 2887 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2909 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2916 | 15 | — | 0080-elements-1.js |
| revealX | 2931 | 15 | — | 0080-elements-1.js |
| focusExpr | 2946 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 2964 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 2996 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3012 | 7 | — | 0090-elements-2.js |
| normalizeField | 3019 | 7 | — | 0090-elements-2.js |
| noteField | 3036 | 9 | — | 0090-elements-2.js |
| stepField | 3045 | 13 | — | 0090-elements-2.js |
| syncTyping | 3060 | 1 | — | 0090-elements-2.js |
| exprChanged | 3061 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3082 | 1 | — | 0090-elements-2.js |
| updateMathView | 3086 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3116 | 8 | — | 0090-elements-2.js |
| mathMarks | 3127 | 9 | — | 0090-elements-2.js |
| naturalSource | 3139 | 8 | — | 0090-elements-2.js |
| revealAt | 3147 | 10 | — | 0090-elements-2.js |
| revealIn | 3158 | 5 | — | 0090-elements-2.js |
| inputNotes | 3193 | 80 | — | 0090-elements-2.js |
| withNotes | 3274 | 10 | — | 0090-elements-2.js |
| previewFor | 3286 | 25 | — | 0090-elements-2.js |
| runPreview | 3311 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3348 | 16 | — | 0090-elements-2.js |
| shownText | 3365 | 6 | — | 0090-elements-2.js |
| displayResult | 3371 | 6 | — | 0090-elements-2.js |
| copyResultText | 3379 | 5 | — | 0090-elements-2.js |
| latexOf | 3387 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3421 | 20 | — | 0090-elements-2.js |
| ungroupText | 3443 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3449 | 4 | — | 0090-elements-2.js |
| resultText | 3453 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3464 | 40 | — | 0090-elements-2.js |
| supText | 3517 | 1 | — | 0090-elements-2.js |
| topApprox | 3519 | 13 | — | 0090-elements-2.js |
| resultLines | 3533 | 7 | — | 0090-elements-2.js |
| hasUnits | 3541 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3546 | 7 | — | 0090-elements-2.js |
| numberNodes | 3556 | 41 | — | 0090-elements-2.js |
| plainInto | 3598 | 13 | — | 0090-elements-2.js |
| groupText | 3617 | 14 | — | 0090-elements-2.js |
| mathWords | 3635 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3699 | 8 | — | 0090-elements-2.js |
| mjLoad | 3713 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3733 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3770 | 7 | — | 0090-elements-2.js |
| showResult | 3777 | 20 | — | 0090-elements-2.js |
| fitLines | 3799 | 27 | — | 0090-elements-2.js |
| mathResult | 3832 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3972 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3973 | 6 | — | 0090-elements-2.js |
| endsOpen | 3980 | 1 | — | 0090-elements-2.js |
| localMessage | 3981 | 13 | — | 0090-elements-2.js |
| sayable | 4002 | 1 | — | 0090-elements-2.js |
| POLE | 4003 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4004 | 1 | — | 0090-elements-2.js |
| typedCall | 4006 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4017 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4030 | 1 | — | 0100-giac-1.js |
| casKind | 4031 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4050 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4062 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4072 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4082 | 10 | — | 0100-giac-1.js |
| casHint | 4094 | 13 | — | 0100-giac-1.js |
| casLoad | 4110 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4114 | 9 | — | 0100-giac-1.js |
| casFailText | 4125 | 1 | — | 0100-giac-1.js |
| casPlain | 4132 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4133 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4138 | 6 | — | 0100-giac-1.js |
| casSame | 4146 | 5 | — | 0100-giac-1.js |
| casNum | 4167 | 6 | — | 0100-giac-1.js |
| casClose | 4175 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4180 | 1 | — | 0100-giac-1.js |
| listOf | 4181 | 1 | — | 0100-giac-1.js |
| casCheck | 4182 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4290 | 5 | — | 0100-giac-1.js |
| casDefinite | 4300 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4352 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4384 | 23 | — | 0100-giac-1.js |
| topSplit | 4408 | 9 | — | 0100-giac-1.js |
| casAngled | 4423 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4429 | 12 | — | 0100-giac-1.js |
| casTry | 4441 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4576 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4595 | 65 | — | 0100-giac-1.js |
| topArgs | 4661 | 10 | — | 0100-giac-1.js |
| engineForm | 4675 | 77 | — | 0100-giac-1.js |
| exactAgain | 4763 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4774 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4811 | 15 | — | 0100-giac-1.js |
| quantityName | 4826 | 1 | — | 0100-giac-1.js |
| dimText | 4828 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4840 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4845 | 25 | — | 0100-giac-1.js |
| showPreview | 4878 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4890 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4891 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4892 | 36 | — | 0100-giac-1.js |
| inchHint | 4931 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4942 | 1 | — | 0100-giac-1.js |
| symbolNote | 4945 | 20 | — | 0100-giac-1.js |
| inchNote | 4965 | 11 | — | 0100-giac-1.js |
| cutMessage | 4977 | 6 | — | 0100-giac-1.js |
| commit | 4995 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5007 | 250 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5272 | 1 | — | 0100-giac-1.js |
| keptStale | 5273 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5275 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5279 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5286 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 5330 | 19 | — | 0100-giac-1.js |
| releaseKept | 5351 | 31 | kept | 0100-giac-1.js |
| keptCut | 5387 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5435 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5458 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5468 | 16 | — | 0100-giac-1.js |
| definitionMade | 5484 | 27 | — | 0100-giac-1.js |
| setInput | 5511 | 8 | — | 0100-giac-1.js |
| ansResolved | 5525 | 13 | — | 0110-giac-2.js |
| ansAgain | 5543 | 22 | ansLater | 0110-giac-2.js |
| announce | 5588 | 7 | — | 0110-giac-2.js |
| formBoxes | 5621 | 1 | — | 0110-giac-2.js |
| cfRow | 5623 | 1 | — | 0110-giac-2.js |
| cfCol | 5624 | 1 | — | 0110-giac-2.js |
| cfOp | 5625 | 1 | — | 0110-giac-2.js |
| cfBig | 5626 | 1 | — | 0110-giac-2.js |
| cfT | 5627 | 1 | — | 0110-giac-2.js |
| cfLbl | 5628 | 1 | — | 0110-giac-2.js |
| textWidth | 5728 | 1 | — | 0110-giac-2.js |
| cfTeX | 5730 | 1 | — | 0110-giac-2.js |
| renderTeX | 5731 | 4 | — | 0110-giac-2.js |
| scanBox | 5739 | 11 | — | 0110-giac-2.js |
| boxText | 5751 | 5 | — | 0110-giac-2.js |
| isName | 5756 | 1 | — | 0110-giac-2.js |
| asUnknown | 5759 | 5 | — | 0110-giac-2.js |
| formUnknown | 5767 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5769 | 9 | — | 0110-giac-2.js |
| formVar | 5779 | 5 | — | 0110-giac-2.js |
| formValue | 5784 | 10 | — | 0110-giac-2.js |
| eqNames | 5795 | 4 | — | 0110-giac-2.js |
| countEq | 5799 | 1 | — | 0110-giac-2.js |
| formProblems | 5801 | 36 | — | 0110-giac-2.js |
| formMissing | 5838 | 9 | — | 0110-giac-2.js |
| openForm | 5848 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5969 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6031 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6055 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6105 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6109 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6144 | 7 | — | 0110-giac-2.js |
| showCellPos | 6151 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6156 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6184 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6194 | 1 | — | 0110-giac-2.js |
| buildEquations | 6195 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6229 | 2 | — | 0110-giac-2.js |
| removeEquation | 6231 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6242 | 6 | — | 0110-giac-2.js |
| eqSide | 6249 | 5 | — | 0110-giac-2.js |
| solveExpr | 6254 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6268 | 4 | — | 0110-giac-2.js |
| closeForm | 6272 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6284 | 4 | — | 0110-giac-2.js |
| focusBox | 6291 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6300 | 11 | — | 0110-giac-2.js |
| formEnter | 6314 | 17 | — | 0110-giac-2.js |
| formChanged | 6331 | 63 | — | 0110-giac-2.js |
| revealResult | 6398 | 14 | — | 0110-giac-2.js |
| formInsert | 6413 | 17 | — | 0110-giac-2.js |
| formCalculate | 6430 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6455 | 8 | — | 0110-giac-2.js |
| formRestore | 6463 | 8 | — | 0110-giac-2.js |
| formRemember | 6472 | 19 | — | 0110-giac-2.js |
| keepDraft | 6494 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6499 | 5 | — | 0110-giac-2.js |
| formStep | 6505 | 14 | — | 0110-giac-2.js |
| formClear | 6519 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6530 | 23 | — | 0110-giac-2.js |
| matrixCells | 6554 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6564 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6577 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6594 | 11 | — | 0110-giac-2.js |
| pasteValue | 6607 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6615 | 10 | — | 0110-giac-2.js |
| pastedValues | 6626 | 12 | — | 0110-giac-2.js |
| pasteText | 6640 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6646 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6713 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6722 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6751 | 27 | — | 0110-giac-2.js |
| parseBlock | 6778 | 17 | — | 0110-giac-2.js |
| formPaste | 6795 | 42 | — | 0110-giac-2.js |
| splitTop | 6839 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6850 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6893 | 8 | — | 0110-giac-2.js |
| hasX | 6907 | 1 | — | 0110-giac-2.js |
| hasVar | 6908 | 1 | — | 0110-giac-2.js |
| r6 | 6909 | 1 | — | 0110-giac-2.js |
| eqVars | 6910 | 4 | — | 0110-giac-2.js |
| formGraphable | 6914 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6934 | 11 | — | 0110-giac-2.js |
| around | 6945 | 1 | — | 0110-giac-2.js |
| pairText | 6946 | 1 | — | 0110-giac-2.js |
| formGraph | 6947 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7031 | 11 | — | 0120-giac-3.js |
| plotSystem | 7043 | 15 | — | 0120-giac-3.js |
| matrixRows | 7069 | 15 | — | 0120-giac-3.js |
| graphRoute | 7084 | 32 | — | 0120-giac-3.js |
| graphOf | 7116 | 23 | — | 0120-giac-3.js |
| graphLabel | 7140 | 2 | — | 0120-giac-3.js |
| plottable | 7147 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7156 | 1 | — | 0120-giac-3.js |
| beforeClose | 7158 | 4 | — | 0120-giac-3.js |
| selectBox | 7164 | 17 | — | 0120-giac-3.js |
| firstPart | 7183 | 5 | — | 0120-giac-3.js |
| referenceParts | 7199 | 5 | — | 0120-giac-3.js |
| referenceText | 7204 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7205 | 1 | — | 0120-giac-3.js |
| lineRefs | 7206 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7207 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7229 | 18 | — | 0120-giac-3.js |
| insertText | 7250 | 7 | — | 0120-giac-3.js |
| wrapValue | 7257 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7271 | 7 | — | 0120-giac-3.js |
| roundHowText | 7279 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7285 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7310 | 4 | — | 0120-giac-3.js |
| halfUlp | 7315 | 5 | — | 0120-giac-3.js |
| keptValue | 7327 | 7 | — | 0120-giac-3.js |
| applyUnc | 7336 | 10 | — | 0120-giac-3.js |
| settlePM | 7350 | 1 | — | 0120-giac-3.js |
| settleUnc | 7355 | 21 | — | 0120-giac-3.js |
| pmRight | 7394 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7395 | 1 | — | 0120-giac-3.js |
| lossKind | 7396 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7411 | 1 | — | 0120-giac-3.js |
| lossFound | 7414 | 17 | — | 0120-giac-3.js |
| settleLoss | 7433 | 31 | — | 0120-giac-3.js |
| lossPreview | 7466 | 6 | — | 0120-giac-3.js |
| decParts | 7474 | 6 | — | 0120-giac-3.js |
| sigDigits | 7481 | 1 | — | 0120-giac-3.js |
| roundSig | 7483 | 12 | — | 0120-giac-3.js |
| decAgree | 7496 | 7 | — | 0120-giac-3.js |
| curPrecision | 7504 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7508 | 1 | — | 0120-giac-3.js |
| ansBack | 7524 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7543 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7546 | 1 | — | 0120-giac-3.js |
| bigTried | 7547 | 1 | — | 0120-giac-3.js |
| hpGet | 7548 | 1 | — | 0120-giac-3.js |
| selUnc | 7552 | 5 | — | 0120-giac-3.js |
| lineUsable | 7558 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7560 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7564 | 5 | — | 0120-giac-3.js |
| refApprox | 7570 | 10 | — | 0120-giac-3.js |
| refineRefs | 7584 | 30 | — | 0120-giac-3.js |
| lineAgain | 7619 | 1 | — | 0120-giac-3.js |
| bigExact | 7620 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7662 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7674 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7680 | 4 | — | 0120-giac-3.js |
| insertResult | 7685 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7723 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7732 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7734 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7740 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7741 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7749 | 1 | — | 0120-giac-3.js |
| renderHistory | 7757 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7796 | 4 | — | 0120-giac-3.js |
| drawOlder | 7800 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7815 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7819 | 12 | — | 0120-giac-3.js |
| historyItem | 7832 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7895 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7921 | 16 | — | 0120-giac-3.js |
| oneItems | 7942 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7943 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7944 | 11 | — | 0120-giac-3.js |
| oneLines | 7955 | 14 | — | 0120-giac-3.js |
| edgeFade | 7971 | 6 | — | 0120-giac-3.js |
| fadeSel | 7981 | 1 | — | 0120-giac-3.js |
| fadesIn | 7982 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7995 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8004 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8030 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8081 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8082 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8090 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8124 | 89 | — | 0120-giac-3.js |
| functionOfX | 8216 | 8 | — | 0120-giac-3.js |
| outerParens | 8225 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8244 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8303 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8313 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8323 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8336 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8340 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8352 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8363 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8366 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8386 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8392 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8393 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8400 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8427 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8447 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8557 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8599 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8788 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8853 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8885 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8905 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10017 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10029 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10052 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10055 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10059 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10076 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10077 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10089 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10100 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10162 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10201 | 114 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 10316 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10358 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10365 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10366 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10379 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10380 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10381 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10387 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10413 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10421 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10487 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10529 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10538 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10547 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10556 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10566 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10580 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10596 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10601 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10613 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10614 | 1 | — | 0150-a-line-of-the.js |
| quoted | 10615 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10616 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10617 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10621 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10624 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10635 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10636 | 11 | — | 0150-a-line-of-the.js |
| editRefs | 10651 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10665 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10666 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10668 | 30 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10703 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10719 | 15 | — | 0150-a-line-of-the.js |
| isAnsNow | 10737 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10738 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10749 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10762 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10796 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10809 | 139 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10949 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10958 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10975 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10984 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11005 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11011 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11032 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11038 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11048 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11063 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11095 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11100 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11139 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11158 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11202 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11269 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11277 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11297 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11302 | 14 | — | 0160-examples.js |
| runStarter | 11316 | 6 | nextOpts | 0160-examples.js |
| useExample | 11464 | 5 | — | 0160-examples.js |
| openExamples | 11469 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11503 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11538 | 7 | — | 0170-catalogs.js |
| catName | 11582 | 1 | — | 0170-catalogs.js |
| openCatalog | 11701 | 73 | — | 0170-catalogs.js |
| catalogRow | 11774 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11807 | 11 | — | 0170-catalogs.js |
| useItem | 11818 | 5 | — | 0170-catalogs.js |
| unitText | 11860 | 5 | — | 0170-catalogs.js |
| loadSugData | 11865 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11872 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11900 | 16 | — | 0170-catalogs.js |
| lookupUnit | 11916 | 15 | — | 0170-catalogs.js |
| unitsIn | 11933 | 14 | — | 0170-catalogs.js |
| unitNote | 11947 | 1 | — | 0170-catalogs.js |
| conversionChips | 11949 | 13 | — | 0170-catalogs.js |
| nameChips | 11964 | 40 | — | 0170-catalogs.js |
| unitCategory | 12005 | 4 | — | 0170-catalogs.js |
| showSuggest | 12009 | 11 | — | 0170-catalogs.js |
| applySuggest | 12021 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12042 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12082 | 62 | — | 0170-catalogs.js |
| argContext | 12149 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12167 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12202 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12230 | 1 | — | 0180-plot.js |
| topParts | 12232 | 12 | — | 0180-plot.js |
| topEquals | 12245 | 9 | — | 0180-plot.js |
| lineItems | 12257 | 28 | — | 0180-plot.js |
| equal2dKey | 12289 | 1 | — | 0180-plot.js |
| equal2dFor | 12290 | 9 | — | 0180-plot.js |
| plotItems | 12299 | 7 | — | 0180-plot.js |
| itemDefines | 12309 | 1 | — | 0180-plot.js |
| boxKind | 12323 | 1 | — | 0180-plot.js |
| tRange | 12325 | 1 | — | 0180-plot.js |
| sampleCurve | 12327 | 27 | — | 0180-plot.js |
| marchCells | 12356 | 48 | — | 0180-plot.js |
| gridAxis | 12404 | 1 | — | 0180-plot.js |
| computeImplicit | 12406 | 45 | — | 0180-plot.js |
| implicitWindow | 12452 | 8 | — | 0180-plot.js |
| shownExpr | 12463 | 1 | — | 0180-plot.js |
| setItems | 12464 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12504 | 1 | — | 0190-sliders.js |
| sliderLetters | 12506 | 13 | — | 0190-sliders.js |
| withSliders | 12520 | 4 | — | 0190-sliders.js |
| sliderOf | 12527 | 9 | — | 0190-sliders.js |
| sliderSet | 12536 | 5 | — | 0190-sliders.js |
| sliderNum | 12542 | 5 | — | 0190-sliders.js |
| sliderValues | 12547 | 5 | — | 0190-sliders.js |
| sliderShown | 12552 | 1 | — | 0190-sliders.js |
| sliderBox | 12555 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12681 | 22 | — | 0190-sliders.js |
| sliderGif | 12705 | 39 | — | 0190-sliders.js |
| frameWithBand | 12745 | 12 | — | 0190-sliders.js |
| closedCurve | 12759 | 6 | — | 0190-sliders.js |
| selfCrossings | 12771 | 35 | — | 0190-sliders.js |
| crossesItself | 12806 | 38 | — | 0190-sliders.js |
| overlapShare | 12847 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12883 | 1 | — | 0190-sliders.js |
| curveValue | 12884 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12898 | 23 | — | 0190-sliders.js |
| computeCurves | 12921 | 9 | — | 0190-sliders.js |
| curvesBox | 12931 | 8 | — | 0190-sliders.js |
| drawCurves | 12939 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12959 | 10 | — | 0190-sliders.js |
| openPlot | 12969 | 189 | — | 0190-sliders.js |
| openPlotWith | 13166 | 30 | — | 0190-sliders.js |
| askEngine | 13202 | 4 | — | 0190-sliders.js |
| numValue | 13210 | 4 | — | 0190-sliders.js |
| exactText | 13215 | 4 | — | 0190-sliders.js |
| applyPending | 13220 | 35 | — | 0190-sliders.js |
| compute | 13255 | 90 | — | 0190-sliders.js |
| autoView | 13345 | 50 | — | 0190-sliders.js |
| ctlRoom | 13396 | 4 | — | 0190-sliders.js |
| withoutRoom | 13401 | 5 | — | 0190-sliders.js |
| gifRoom | 13407 | 5 | — | 0190-sliders.js |
| niceStep | 13412 | 6 | — | 0190-sliders.js |
| engineNum | 13419 | 3 | — | 0190-sliders.js |
| fmt | 13423 | 7 | — | 0190-sliders.js |
| gridValues | 13432 | 8 | — | 0190-sliders.js |
| viewOk | 13441 | 4 | — | 0190-sliders.js |
| draw | 13445 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13556 | 27 | — | 0190-sliders.js |
| shortValue | 13585 | 10 | — | 0190-sliders.js |
| zoom | 13595 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13626 | 134 | — | 0190-sliders.js |
| showPoint | 13760 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13786 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 13835 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13836 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13841 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13857 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13861 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13862 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13877 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13903 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13910 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13925 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13966 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13970 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13971 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13973 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13982 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13993 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14004 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14015 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14039 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14052 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14073 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14080 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14087 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14106 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14124 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14126 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14139 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14166 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14168 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14173 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14186 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14194 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14196 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14215 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14238 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14244 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14251 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14270 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14296 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14308 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14321 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14328 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14329 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14331 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14332 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14338 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14355 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14382 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14450 | 56 | — | 0230-area.js |
| syncAreaBox | 14507 | 8 | — | 0230-area.js |
| setAreaOpen | 14517 | 11 | — | 0230-area.js |
| revToggled | 14530 | 11 | — | 0230-area.js |
| revFailed | 14549 | 6 | — | 0230-area.js |
| revLit | 14555 | 1 | — | 0230-area.js |
| revTo3d | 14556 | 25 | — | 0230-area.js |
| revHint | 14583 | 5 | — | 0230-area.js |
| revReady | 14590 | 7 | — | 0230-area.js |
| buildShapes | 14601 | 27 | — | 0230-area.js |
| buildShapes2d | 14628 | 1 | — | 0230-area.js |
| drawShape2d | 14631 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14642 | 19 | — | 0230-area.js |
| areaG | 14661 | 1 | — | 0230-area.js |
| areaTyped | 14665 | 1 | — | 0230-area.js |
| areaPairChanged | 14666 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14733 | 16 | — | 0230-area.js |
| findCrossings | 14751 | 32 | — | 0230-area.js |
| niceNumber | 14785 | 14 | — | 0230-area.js |
| short | 14799 | 1 | — | 0230-area.js |
| numberPart | 14801 | 4 | — | 0230-area.js |
| splitRoots | 14806 | 8 | — | 0230-area.js |
| computeArea | 14817 | 10 | — | 0230-area.js |
| areaKey | 14828 | 4 | — | 0230-area.js |
| showAreaMode | 14832 | 7 | — | 0230-area.js |
| setAreaMode | 14839 | 11 | — | 0230-area.js |
| revealArea | 14851 | 9 | — | 0230-area.js |
| computeAreaOnly | 14861 | 72 | — | 0230-area.js |
| numberPartVec | 14933 | 1 | — | 0230-area.js |
| seriesY | 14936 | 11 | — | 0230-area.js |
| drawArea | 14947 | 88 | — | 0230-area.js |
| fmtK | 15036 | 5 | — | 0230-area.js |
| revState | 15042 | 4 | — | 0230-area.js |
| revUndoable | 15046 | 12 | — | 0230-area.js |
| revRestore | 15058 | 7 | — | 0230-area.js |
| revOpen | 15066 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15085 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15086 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15088 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15093 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15103 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15106 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15119 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15153 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15160 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15168 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15188 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15198 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15202 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15257 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15259 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15397 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15424 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15504 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15646 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15678 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15691 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15707 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15708 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15710 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15722 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15735 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15742 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15746 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15757 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15963 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15980 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16146 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16164 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16167 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16191 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16211 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16218 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16243 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16256 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16322 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16436 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16471 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16484 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16513 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16535 | 1 | — | 0260-volume.js |
| shapeTo3d | 16537 | 7 | — | 0260-volume.js |
| buildVolume3d | 16544 | 141 | — | 0260-volume.js |
| volumeAuto | 16687 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16699 | 6 | — | 0260-volume.js |
| drawSphere | 16707 | 25 | — | 0260-volume.js |
| clearVolume | 16733 | 8 | — | 0260-volume.js |
| setVolumeShade | 16743 | 14 | — | 0260-volume.js |
| solidNow | 16765 | 7 | — | 0260-volume.js |
| showSolidValues | 16772 | 17 | — | 0260-volume.js |
| solidRefresh | 16790 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16795 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16802 | 30 | — | 0260-volume.js |
| volumeSetup | 16833 | 10 | — | 0260-volume.js |
| realRegion | 16853 | 9 | — | 0260-volume.js |
| findRealRegion | 16862 | 58 | — | 0260-volume.js |
| signChanges | 16921 | 9 | — | 0260-volume.js |
| polar | 16930 | 1 | — | 0260-volume.js |
| regionExpr | 16933 | 6 | — | 0260-volume.js |
| regionNumeric | 16941 | 10 | — | 0260-volume.js |
| regionDigits | 16952 | 1 | — | 0260-volume.js |
| regionExact | 16958 | 1 | — | 0260-volume.js |
| regionIntegral | 16961 | 9 | — | 0260-volume.js |
| aboutValue | 16971 | 1 | — | 0260-volume.js |
| computeVolume | 16974 | 32 | — | 0260-volume.js |
| encOffer | 17009 | 9 | — | 0260-volume.js |
| computeSurface | 17020 | 64 | — | 0260-volume.js |
| encD | 17107 | 1 | — | 0260-volume.js |
| encGrid | 17109 | 5 | — | 0260-volume.js |
| encParts | 17115 | 22 | — | 0260-volume.js |
| encEdge | 17139 | 14 | — | 0260-volume.js |
| nearSimples | 17154 | 12 | — | 0260-volume.js |
| nearSimple | 17166 | 1 | — | 0260-volume.js |
| shiftSq | 17168 | 1 | — | 0260-volume.js |
| encValues | 17170 | 1 | — | 0260-volume.js |
| encRound | 17172 | 39 | — | 0260-volume.js |
| encRect | 17213 | 33 | — | 0260-volume.js |
| encSum | 17248 | 28 | — | 0260-volume.js |
| encNumeric | 17278 | 6 | — | 0260-volume.js |
| encText | 17285 | 12 | — | 0260-volume.js |
| encExpr | 17299 | 13 | — | 0260-volume.js |
| encIntegral | 17314 | 20 | — | 0260-volume.js |
| encRegion | 17337 | 34 | — | 0260-volume.js |
| computeEnclosed | 17372 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17462 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17463 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17477 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17494 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17496 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17595 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17667 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17684 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17684 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17686 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17693 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17708 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17716 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17722 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17756 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17766 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17777 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17861 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17867 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17885 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17958 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17960 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17969 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17994 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18025 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18091 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18111 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18124 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18135 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18136 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18142 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18192 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18193 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18199 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18223 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18232 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18263 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18270 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18273 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18280 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18298 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18302 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18325 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18332 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18337 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18338 | 176 | — | 0290-3d-plot-1.js |
| zRange3d | 18515 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18528 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18578 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18586 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18602 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18636 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18654 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18655 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18662 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18668 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18680 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18685 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18700 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18719 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18740 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18790 | 10 | — | 0290-3d-plot-1.js |
| labText | 18801 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18804 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18805 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18816 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18831 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18836 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18855 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18870 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18899 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18901 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18903 | 1 | — | 0290-3d-plot-1.js |
| digits | 18905 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18915 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18919 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18926 | 29 | — | 0290-3d-plot-1.js |
| digText | 18956 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18965 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18967 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18969 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18973 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18985 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19065 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19074 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19090 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19097 | 164 | — | 0290-3d-plot-1.js |
| legend3d | 19264 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19291 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19320 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19341 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19353 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19366 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19379 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19439 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19442 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19471 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19549 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19580 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19622 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19668 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19675 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19681 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19690 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19695 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19701 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19702 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19703 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19707 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19708 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19709 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19717 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19769 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19793 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19850 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19880 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19911 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19935 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19942 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19997 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20004 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20215 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20234 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20277 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20280 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20281 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20283 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20287 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20293 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20408 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20456 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20476 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20611 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20624 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20681 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20802 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20967 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21010 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21210 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21231 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21233 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21244 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21263 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21294 | 1 | — | 0310-3d-plot-3.js |
| pp | 21296 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21299 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21306 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21316 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21323 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21361 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21401 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21409 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21416 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21446 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21448 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21455 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21472 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21486 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21561 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21676 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21746 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21775 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21828 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21853 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21912 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21924 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22176 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22180 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22963 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22976 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22997 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23028 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23248 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23249 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23251 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23260 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23261 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23263 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23266 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23267 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23273 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23284 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23285 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23298 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23331 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23343 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23363 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23386 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23410 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23431 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23446 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23466 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23491 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23501 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23524 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23553 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24075 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24081 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24083 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24102 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24160 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24164 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24170 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24178 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24190 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24390 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24393 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24396 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24397 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24398 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24424 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24431 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24443 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24452 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24472 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24495 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24501 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24505 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24524 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24562 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24606 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24640 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24642 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24643 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24649 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24651 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24663 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24676 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24688 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24699 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24718 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24731 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24753 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24760 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24772 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24777 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24822 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24850 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24865 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24902 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24970 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 25179 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25204 | 14 | — | 0380-user-definitions.js |
| noteNames | 25219 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25235 | 26 | — | 0380-user-definitions.js |
| renameDef | 25265 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25274 | 1 | — | 0380-user-definitions.js |
| openDefs | 25275 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25422 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25430 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25449 | 9 | — | 0390-exchange-rates.js |
| openRates | 25458 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25492 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25502 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25503 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25512 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25523 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25533 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25577 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25597 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 25608 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25621 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25634 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25635 | 30 | selSeq | 0400-history-search-selection.js |
| selKey | 25670 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25671 | 13 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25685 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25709 | 4 | — | 0400-history-search-selection.js |
| answerNumber | 25713 | 16 | — | 0400-history-search-selection.js |
| valueNumber | 25732 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 25740 | 12 | — | 0400-history-search-selection.js |
| selMore | 25752 | 69 | — | 0400-history-search-selection.js |
| numbersTo | 25822 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25827 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25838 | 5 | — | 0400-history-search-selection.js |
| tableAnswer | 25843 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 25859 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 25868 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25893 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25918 | 12 | — | 0410-memory-keys.js |
| showMemory | 25930 | 6 | — | 0410-memory-keys.js |
| memOp | 25942 | 17 | memory | 0410-memory-keys.js |
| memRecall | 25959 | 3 | — | 0410-memory-keys.js |
| memAdd | 25962 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26012 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26029 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26039 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26045 | 5 | — | 0420-what-is-new.js |
| closeNews | 26052 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26053 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26098 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26121 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26122 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26125 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26136 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26138 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26167 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26177 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26182 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26191 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26241 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26243 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26259 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26268 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26277 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26295 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26317 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26335 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26344 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26361 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26364 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26370 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26379 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26389 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26400 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26423 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26444 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26445 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26459 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26465 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26471 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26486 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26590 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26597 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26625 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26631 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26640 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26647 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26656 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26661 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26666 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26667 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26668 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26677 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26682 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26693 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26700 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26724 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26727 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26744 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26775 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26782 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26785 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26788 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26792 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26803 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26822 | 213 | — | 0440-everyday-calculations.js |
| showTable | 27037 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27055 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27057 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27065 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27068 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27077 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27084 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27091 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27119 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27120 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27124 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27136 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27150 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27212 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27245 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27334 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27347 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27380 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27443 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27445 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27481 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27488 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27490 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27491 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27493 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27493 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27494 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27496 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27498 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27499 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27502 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27506 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27506 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27508 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27509 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27510 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27512 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27514 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27527 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27533 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27536 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27537 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27541 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27602 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27612 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27622 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27725 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27800 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27850 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27923 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27963 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27968 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27974 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28032 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28039 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28041 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28061 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28062 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28063 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28065 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28068 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28069 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28115 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28130 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28134 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28140 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28146 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28192 | 1 | — | 0450-conversion.js |
| fuelFrom | 28193 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28196 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28215 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28217 | 5 | — | 0460-statistics-1.js |
| statNum | 28223 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28238 | 5 | — | 0460-statistics-1.js |
| statVal | 28247 | 4 | — | 0460-statistics-1.js |
| statPlain | 28258 | 16 | — | 0460-statistics-1.js |
| statTextTo | 28279 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28291 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28302 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28315 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28322 | 4 | — | 0460-statistics-1.js |
| statMedian | 28332 | 1 | — | 0460-statistics-1.js |
| statSum | 28336 | 5 | — | 0460-statistics-1.js |
| statOne | 28342 | 17 | — | 0460-statistics-1.js |
| allSame | 28362 | 1 | — | 0460-statistics-1.js |
| statLine | 28365 | 17 | — | 0460-statistics-1.js |
| statR2 | 28384 | 10 | — | 0460-statistics-1.js |
| statModels | 28395 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28514 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28524 | 14 | — | 0460-statistics-1.js |
| slipKey | 28566 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28568 | 155 | — | 0460-statistics-1.js |
| importDecode | 28738 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28755 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28776 | 7 | — | 0460-statistics-1.js |
| importParse | 28784 | 33 | — | 0460-statistics-1.js |
| importFailText | 28817 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28828 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28843 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28918 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28942 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28948 | 2 | — | 0460-statistics-1.js |
| noteWord | 28951 | 1 | — | 0460-statistics-1.js |
| noteUses | 28953 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28967 | 647 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29619 | 9 | — | 0460-statistics-1.js |
| DISTS | 29629 | 7 | — | 0460-statistics-1.js |
| distCheck | 29638 | 7 | — | 0460-statistics-1.js |
| distPdf | 29646 | 14 | — | 0460-statistics-1.js |
| distMoments | 29681 | 7 | — | 0470-statistics-2.js |
| distRange | 29688 | 8 | — | 0470-statistics-2.js |
| distExpr | 29702 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29719 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29762 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29790 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29806 | 8 | — | 0470-statistics-2.js |
| tickNum | 29814 | 1 | — | 0470-statistics-2.js |
| binStep | 29818 | 10 | — | 0470-statistics-2.js |
| statPoly | 29829 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29850 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29852 | 1 | — | 0470-statistics-2.js |
| statsNow | 29858 | 1 | — | 0470-statistics-2.js |
| statsWith | 29862 | 6 | — | 0470-statistics-2.js |
| statOneDec | 29873 | 20 | — | 0470-statistics-2.js |
| statSqrt | 29896 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 29910 | 734 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30644 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31007 | 1 | — | 0480-tools-1.js |
| toolMatches | 31008 | 6 | — | 0480-tools-1.js |
| toolTexts | 31019 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31032 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31041 | 4 | — | 0480-tools-1.js |
| toolMoment | 31050 | 1 | — | 0480-tools-1.js |
| toolCopy | 31051 | 1 | — | 0480-tools-1.js |
| toolKeep | 31052 | 1 | — | 0480-tools-1.js |
| toolMemo | 31054 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31055 | 1 | — | 0480-tools-1.js |
| itApi | 31056 | 8 | — | 0480-tools-1.js |
| loadCAD | 31065 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31071 | 4 | — | 0480-tools-1.js |
| cadApi | 31075 | 12 | — | 0480-tools-1.js |
| openCAD | 31087 | 4 | — | 0480-tools-1.js |
| pickCad | 31093 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31118 | 8 | — | 0480-tools-1.js |
| cadArrived | 31126 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 31153 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31156 | 4 | — | 0480-tools-1.js |
| arApi | 31162 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31169 | 3 | — | 0480-tools-1.js |
| loadTech | 31175 | 4 | — | 0480-tools-1.js |
| jsonOf | 31179 | 1 | — | 0480-tools-1.js |
| techApi | 31180 | 23 | — | 0480-tools-1.js |
| openTech | 31203 | 3 | — | 0480-tools-1.js |
| addToolLine | 31208 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31221 | 1 | — | 0480-tools-1.js |
| itKindOf | 31226 | 15 | — | 0480-tools-1.js |
| itWork | 31241 | 4 | — | 0480-tools-1.js |
| itPreview | 31246 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 31255 | 8 | — | 0480-tools-1.js |
| updateItBand | 31266 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31282 | 3 | — | 0480-tools-1.js |
| useTool | 31285 | 11 | — | 0480-tools-1.js |
| toolRow | 31296 | 5 | — | 0480-tools-1.js |
| openTools | 31301 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31344 | 2 | — | 0480-tools-1.js |
| PV | 31347 | 23 | — | 0480-tools-1.js |
| PHYS | 31372 | 144 | — | 0480-tools-1.js |
| sigDigits | 31517 | 8 | — | 0480-tools-1.js |
| sigRound | 31527 | 13 | — | 0480-tools-1.js |
| unitShow | 31541 | 1 | — | 0480-tools-1.js |
| supNum | 31542 | 1 | — | 0480-tools-1.js |
| unitDim | 31545 | 8 | — | 0480-tools-1.js |
| physValue | 31555 | 11 | — | 0480-tools-1.js |
| physParse | 31567 | 6 | — | 0480-tools-1.js |
| physSolve | 31574 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31614 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 31811 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31812 | 1 | — | 0480-tools-1.js |
| prRng | 31815 | 5 | — | 0480-tools-1.js |
| prGcd | 31820 | 1 | — | 0480-tools-1.js |
| prQ | 31821 | 1 | — | 0480-tools-1.js |
| prQtext | 31822 | 1 | — | 0480-tools-1.js |
| prPoly | 31825 | 9 | — | 0480-tools-1.js |
| prMake | 31835 | 75 | — | 0480-tools-1.js |
| prSteps | 31911 | 1 | — | 0480-tools-1.js |
| prAsk | 31912 | 6 | — | 0480-tools-1.js |
| prAnswer | 31919 | 8 | — | 0480-tools-1.js |
| prParts | 31928 | 7 | — | 0480-tools-1.js |
| prJudge | 31936 | 23 | — | 0480-tools-1.js |
| prHint | 31960 | 11 | — | 0480-tools-1.js |
| prRedo | 31971 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 31972 | 1 | — | 0480-tools-1.js |
| prRedoDel | 31973 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 31977 | 2 | — | 0480-tools-1.js |
| prIsIT | 31979 | 1 | — | 0480-tools-1.js |
| prSub | 31980 | 1 | — | 0480-tools-1.js |
| prGroup4 | 31981 | 1 | — | 0480-tools-1.js |
| prMakeIT | 31982 | 76 | — | 0480-tools-1.js |
| prAskIT | 32058 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32084 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32096 | 18 | — | 0480-tools-1.js |
| prHintIT | 32115 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32143 | 32 | — | 0480-tools-1.js |
| itGoName | 32291 | 6 | — | 0490-tools-2.js |
| itGo | 32297 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32302 | 23 | — | 0490-tools-2.js |
| openITIndex | 32325 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32339 | 13 | — | 0490-tools-2.js |
| prPrint | 32352 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32362 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32472 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32556 | 1 | — | 0490-tools-2.js |
| cardOf | 32565 | 1 | — | 0490-tools-2.js |
| levelName | 32566 | 1 | — | 0490-tools-2.js |
| openLearn | 32567 | 30 | — | 0490-tools-2.js |
| cardGraph | 32598 | 34 | — | 0490-tools-2.js |
| cardExample | 32635 | 18 | — | 0490-tools-2.js |
| cardSection | 32653 | 1 | — | 0490-tools-2.js |
| symLearned | 32670 | 1 | — | 0490-tools-2.js |
| symDictInto | 32671 | 26 | — | 0490-tools-2.js |
| symExample | 32699 | 5 | — | 0490-tools-2.js |
| symSlider | 32705 | 25 | — | 0490-tools-2.js |
| openSymCard | 32731 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32758 | 33 | — | 0490-tools-2.js |
| openCard | 32792 | 34 | — | 0490-tools-2.js |
| autoArgs | 32827 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32837 | 27 | — | 0490-tools-2.js |
| keyWhere | 32868 | 8 | — | 0490-tools-2.js |
| howShown | 32876 | 1 | — | 0490-tools-2.js |
| howGo | 32877 | 1 | — | 0490-tools-2.js |
| howRow | 32878 | 9 | — | 0490-tools-2.js |
| cardForLine | 32888 | 24 | — | 0490-tools-2.js |
| cardKeys | 32913 | 1 | — | 0490-tools-2.js |
| cardHow | 32918 | 7 | — | 0490-tools-2.js |
| lsE | 32926 | 1 | — | 0490-tools-2.js |
| lsS | 32927 | 1 | — | 0490-tools-2.js |
| lessonFill | 32938 | 10 | — | 0490-tools-2.js |
| prHow | 32949 | 1 | — | 0490-tools-2.js |
| unitSheet | 32952 | 10 | — | 0490-tools-2.js |
| newestLine | 32965 | 1 | — | 0490-tools-2.js |
| openToolId | 32966 | 1 | — | 0490-tools-2.js |
| open3dTry | 32967 | 7 | — | 0490-tools-2.js |
| needLine | 32974 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 32975 | 36 | — | 0490-tools-2.js |
| openAppCard | 33011 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33030 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33035 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33043 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33055 | 8 | — | 0500-lists.js |
| openLists | 33063 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33073 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33132 | 2 | — | 0510-result-actions.js |
| copyActs | 33134 | 1 | — | 0510-result-actions.js |
| valueSheet | 33135 | 6 | — | 0510-result-actions.js |
| resultSheet | 33143 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33157 | 7 | — | 0510-result-actions.js |
| keepResult | 33169 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33336 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33538 | 33 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33573 | 10 | — | 0520-settings.js |
| fitBar | 33587 | 8 | — | 0520-settings.js |
| setPrecisionNow | 33598 | 10 | — | 0520-settings.js |
| precisionSheet | 33609 | 14 | — | 0520-settings.js |
| cycle | 33623 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33649 | 5 | — | 0530-about.js |
| shareApp | 33655 | 6 | — | 0530-about.js |
| sendFeedback | 33663 | 9 | — | 0530-about.js |
| openAbout | 33672 | 51 | — | 0530-about.js |
| loadLicenses | 33724 | 10 | — | 0530-about.js |
| openLicenses | 33734 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 33764 | 1 | — | 0540-pro.js |
| proPrompt | 33770 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33807 | 5 | — | 0540-pro.js |
| openTerms | 33815 | 1 | — | 0540-pro.js |
| cautionLine | 33821 | 4 | — | 0540-pro.js |
| joinSentences | 33826 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33831 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33843 | 1 | — | 0540-pro.js |
| PRO_LINE | 33845 | 24 | — | 0540-pro.js |
| PRO_INFO | 33870 | 32 | — | 0540-pro.js |
| proFeatures | 33906 | 7 | — | 0540-pro.js |
| proIco | 33936 | 6 | — | 0540-pro.js |
| freeFeatures | 33943 | 6 | — | 0540-pro.js |
| openPro | 33949 | 7 | — | 0540-pro.js |
| proStrip | 33960 | 18 | — | 0540-pro.js |
| fillPro | 33978 | 78 | — | 0540-pro.js |
| buyPro | 34056 | 4 | — | 0540-pro.js |
| restorePro | 34060 | 5 | — | 0540-pro.js |
| proChanged | 34066 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34082 | 30 | — | 0550-export.js |
| plainNumber | 34117 | 10 | — | 0550-export.js |
| clearHistImport | 34135 | 4 | histImport | 0550-export.js |
| importHistory | 34139 | 6 | histImport | 0550-export.js |
| csvContext | 34160 | 6 | — | 0550-export.js |
| readContext | 34166 | 13 | — | 0550-export.js |
| mapSnapshot | 34179 | 1 | — | 0550-export.js |
| fitFormOk | 34184 | 1 | — | 0550-export.js |
| histArith | 34190 | 28 | — | 0550-export.js |
| histValueOk | 34218 | 1 | — | 0550-export.js |
| histDec | 34226 | 1 | — | 0550-export.js |
| histKindCell | 34234 | 1 | — | 0550-export.js |
| histValueCell | 34241 | 1 | — | 0550-export.js |
| histSolFits | 34244 | 9 | — | 0550-export.js |
| histValueFits | 34256 | 21 | — | 0550-export.js |
| histToolFromFile | 34281 | 15 | — | 0550-export.js |
| histKeyExpr | 34297 | 1 | — | 0550-export.js |
| histFromComma | 34299 | 7 | — | 0550-export.js |
| histFromFile | 34310 | 6 | — | 0550-export.js |
| histExprFromFile | 34319 | 4 | — | 0550-export.js |
| histMinute | 34325 | 1 | — | 0550-export.js |
| histFileSame | 34338 | 24 | — | 0550-export.js |
| histAnswerKey | 34365 | 6 | — | 0550-export.js |
| histSameLine | 34371 | 13 | — | 0550-export.js |
| histMergeOk | 34387 | 1 | — | 0550-export.js |
| renumberRead | 34392 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34407 | 6 | — | 0550-export.js |
| parseHistoryFile | 34414 | 91 | — | 0550-export.js |
| histLoss | 34518 | 1 | — | 0550-export.js |
| histCsvKey | 34519 | 1 | — | 0550-export.js |
| readHistoryFile | 34528 | 85 | histPinned | 0550-export.js |
| historyFileText | 34617 | 1 | — | 0550-export.js |
| exportHistory | 34620 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34651 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34656 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34664 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34674 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34680 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34689 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34707 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34737 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34760 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34767 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 34802 | 7 | — | 0570-back-pause.js |
| resetKeys | 34813 | 20 | — | 0570-back-pause.js |
| resetSheet | 34833 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 34858 | 12 | — | 0570-back-pause.js |
| undoReady | 34872 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 34876 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 34878 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 34881 | 7 | — | 0570-back-pause.js |
| resetAll | 34888 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 34918 | 5 | — | 0570-back-pause.js |
| putBackDefs | 34924 | 10 | — | 0570-back-pause.js |
| resetUndo | 34934 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 34994 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35003 | 9 | — | 0570-back-pause.js |
| plainObj | 35012 | 1 | — | 0570-back-pause.js |
| nameOk | 35014 | 1 | — | 0570-back-pause.js |
| textOk | 35015 | 1 | — | 0570-back-pause.js |
| defVarOk | 35016 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35017 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35020 | 2 | — | 0570-back-pause.js |
| backupValue | 35023 | 51 | — | 0570-back-pause.js |
| backupCheck | 35077 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35126 | 4 | — | 0570-back-pause.js |
| utf8Size | 35151 | 10 | — | 0570-back-pause.js |
| megabytes | 35161 | 1 | — | 0570-back-pause.js |
| groupedInt | 35162 | 1 | — | 0570-back-pause.js |
| backupOver | 35164 | 35 | — | 0570-back-pause.js |
| backupData | 35200 | 23 | — | 0570-back-pause.js |
| backupExport | 35223 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35260 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35274 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35292 | 13 | — | 0570-back-pause.js |
| backupArrived | 35306 | 7 | — | 0570-back-pause.js |
| backupSheet | 35314 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35344 | 12 | — | 0570-back-pause.js |
| backupApply | 35356 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35404 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35405 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35438 | 3 | — | 0580-boot.js |
| activeSkin | 35441 | 1 | — | 0580-boot.js |
| skinFace | 35443 | 6 | — | 0580-boot.js |
| openSettingAt | 35450 | 8 | — | 0580-boot.js |
| openThemes | 35459 | 5 | — | 0580-boot.js |
| closeSkinTip | 35469 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35470 | 21 | skinTip | 0580-boot.js |
| tellBars | 35494 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35504 | 7 | — | 0580-boot.js |
| addKeyHint | 35512 | 4 | — | 0580-boot.js |
| syncKeyHints | 35516 | 6 | — | 0580-boot.js |
| fitKeyHints | 35524 | 13 | — | 0580-boot.js |
| applyTheme | 35538 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35569 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35593 | 20 | — | 0580-boot.js |
| chooseLanguage | 35616 | 5 | — | 0580-boot.js |
| langAutoLabel | 35622 | 5 | — | 0580-boot.js |
| langAutoNote | 35627 | 1 | — | 0580-boot.js |
| setLanguage | 35628 | 25 | — | 0580-boot.js |
| boot | 35677 | 28 | — | 0580-boot.js |
| startupMark | 35710 | 8 | — | 0580-boot.js |
| startEngine | 35718 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
