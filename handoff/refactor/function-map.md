# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,729、ページの関数の一番上の関数 1,564、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22143 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29864 | 734 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28925 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23516 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21887 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4972 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26785 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24933 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15720 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33290 | 202 | settings | 0520-settings.js |
| liquidPaint | 20973 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24153 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8564 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPlot | 12933 | 189 | sliders (1.15.0) | 0190-sliders.js |
| openPhysicsTool | 31568 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 19967 | 177 | 3D plot | 0300-3d-plot-2.js |
| build3d | 18301 | 176 | 3D plot | 0290-3d-plot-1.js |
| compute3d | 19060 | 164 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15943 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 20765 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30598 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28531 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 25238 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31326 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16507 | 141 | volume (3D graph) | 0260-volume.js |
| applyHistEdit | 10774 | 139 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| buildRevolution | 15467 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15222 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13590 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20439 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10922 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1444 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2434 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27015 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1342 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10297 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1451 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1940 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2175 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25411 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7721 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2399 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25539 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28804 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1448 | 45 | 2 | keepLine, releaseKept |
| histSel | 1424 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1453 | 7 | 2 | liveCell, liveCellOff |
| page | 1735 | 7 | 2 | setPage, settingsChanged |
| sugData | 11799 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35357 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1424 | 4 | 2 | closeNews, showNews |
| memory | 1426 | 4 | 2 | memAdd, memOp |
| fromBand | 1454 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 474 | 3 | 2 | ansAgain, ansBack |
| committing | 4949 | 3 | 2 | commit, commitWork |
| stopping | 4949 | 3 | 2 | commit, commitWork |
| skinTip | 35422 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1424 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1453 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1524 | 2 | 2 | autoFold, foldKeys |
| refitT | 623 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 687 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1424 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1452 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4949 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11261 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11799 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11799 | 1 | 2 | keepLine, updateSuggest |
| histImport | 34086 | 1 | 2 | clearHistImport, importHistory |
| S | 655 | 79 | 1 | openSettings |
| NF | 726 | 46 | 1 | applyNumFmt |
| commaMode | 726 | 36 | 1 | applyNumFmt |
| engineReady | 3002 | 11 | 1 | startEngine |
| ansNos | 1359 | 8 | 1 | setAnsNos |
| PRO | 935 | 6 | 1 | proChanged |
| keysFolded | 1984 | 6 | 1 | foldKeys |
| dualKeys | 1940 | 5 | 1 | applyDualKeys |
| histTouching | 1467 | 4 | 1 | histTouchEnd |
| rpnKeys | 1893 | 4 | 1 | buildKeypad |
| digitsSeen | 26230 | 4 | 1 | digitsMark |
| histReveal | 1457 | 3 | 1 | revealHistLine |
| pinch | 1584 | 3 | 1 | bindPinch |
| olderJob | 7721 | 3 | 1 | renderHistory |
| engineName | 33593 | 3 | 1 | startEngine |
| toastTimer | 311 | 2 | 1 | toast |
| ansFromPage | 484 | 2 | 1 | setAnsFromPage |
| liveRes | 1452 | 2 | 1 | showPreview |
| progEl | 2112 | 2 | 1 | progBand |
| previewTimer | 3002 | 2 | 1 | exprChanged |
| busyTimer | 4949 | 2 | 1 | commitWork |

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
| textMax | 601 | 1 | — | 0040-settings.js |
| clampText | 602 | 1 | — | 0040-settings.js |
| textFactor | 603 | 1 | — | 0040-settings.js |
| textScale | 604 | 1 | — | 0040-settings.js |
| histScale | 605 | 1 | — | 0040-settings.js |
| wrapMode | 613 | 1 | — | 0040-settings.js |
| wrapChars | 614 | 1 | — | 0040-settings.js |
| applyWrap | 615 | 5 | — | 0040-settings.js |
| applyTextSize | 624 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 640 | 5 | refitT | 0040-settings.js |
| setTextFactor | 647 | 8 | — | 0040-settings.js |
| saveSettings | 688 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 708 | 4 | — | 0050-number-format.js |
| localeFormat | 715 | 11 | — | 0050-number-format.js |
| groupLike | 733 | 14 | — | 0050-number-format.js |
| applyNumFmt | 748 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 770 | 13 | — | 0050-number-format.js |
| isDigit | 783 | 1 | — | 0050-number-format.js |
| ungroupDots | 789 | 4 | — | 0050-number-format.js |
| toInternal | 793 | 10 | — | 0050-number-format.js |
| toDisplay | 804 | 8 | — | 0050-number-format.js |
| mathSource | 815 | 13 | — | 0050-number-format.js |
| commaMath | 829 | 17 | — | 0050-number-format.js |
| decSign | 847 | 1 | — | 0050-number-format.js |
| digitSpaces | 859 | 20 | — | 0050-number-format.js |
| groupedRun | 882 | 11 | — | 0050-number-format.js |
| formatProblem | 894 | 29 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 936 | 8 | — | 0060-pro.js |
| proOffered | 944 | 1 | — | 0060-pro.js |
| hasPro | 945 | 1 | — | 0060-pro.js |
| proGate | 1016 | 6 | — | 0060-pro.js |
| maxPrecision | 1022 | 1 | — | 0060-pro.js |
| try3dLeft | 1032 | 4 | — | 0060-pro.js |
| can3d | 1036 | 1 | — | 0060-pro.js |
| may3d | 1038 | 1 | — | 0060-pro.js |
| open3dOk | 1040 | 6 | — | 0060-pro.js |
| startTry3d | 1046 | 6 | — | 0060-pro.js |
| endTry3d | 1053 | 7 | — | 0060-pro.js |
| showTry3d | 1060 | 1 | — | 0060-pro.js |
| trycadLeft | 1065 | 1 | — | 0060-pro.js |
| trycadMark | 1069 | 1 | — | 0060-pro.js |
| trycadWasOn | 1070 | 1 | — | 0060-pro.js |
| cadOk | 1071 | 12 | — | 0060-pro.js |
| endTrycad | 1083 | 6 | — | 0060-pro.js |
| left3d | 1091 | 6 | — | 0060-pro.js |
| reviewApi | 1121 | 4 | — | 0060-pro.js |
| reviewRec | 1125 | 1 | — | 0060-pro.js |
| installTime | 1133 | 6 | — | 0060-pro.js |
| reviewWhy | 1140 | 17 | — | 0060-pro.js |
| reviewMoment | 1158 | 6 | — | 0060-pro.js |
| askReview | 1164 | 6 | — | 0060-pro.js |
| reviewNote | 1170 | 1 | — | 0060-pro.js |
| noteUse | 1176 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1181 | 8 | — | 0060-pro.js |
| reviewDone | 1190 | 7 | — | 0060-pro.js |
| decimalsOnly | 1204 | 1 | — | 0060-pro.js |
| optsFor | 1205 | 4 | — | 0060-pro.js |
| addNotes | 1212 | 4 | — | 0060-pro.js |
| exactBeside | 1219 | 4 | — | 0060-pro.js |
| plainerForms | 1223 | 16 | — | 0060-pro.js |
| engineOpts | 1239 | 7 | — | 0060-pro.js |
| timeLimit | 1249 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1267 | 14 | — | 0070-history.js |
| histLineCheck | 1307 | 16 | — | 0070-history.js |
| validAnsNo | 1323 | 1 | — | 0070-history.js |
| histNoOf | 1341 | 1 | — | 0070-history.js |
| numberLines | 1344 | 6 | histNo | 0070-history.js |
| ansSkip | 1358 | 1 | — | 0070-history.js |
| setAnsNos | 1367 | 4 | ansNos | 0070-history.js |
| ansOf | 1373 | 13 | — | 0070-history.js |
| ansFollowHistory | 1388 | 12 | — | 0070-history.js |
| ansNowIndex | 1401 | 6 | — | 0070-history.js |
| saveHistoryNow | 1414 | 1 | — | 0070-history.js |
| trimHistory | 1417 | 6 | — | 0070-history.js |
| clip | 1429 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1478 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1484 | 1 | — | 0080-elements-1.js |
| histUser | 1485 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1486 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1512 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1527 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1538 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1560 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1566 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1585 | 1 | — | 0080-elements-1.js |
| pinchApply | 1588 | 9 | — | 0080-elements-1.js |
| freezeLong | 1601 | 9 | — | 0080-elements-1.js |
| thawLong | 1610 | 1 | — | 0080-elements-1.js |
| bindPinch | 1611 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1721 | 1 | — | 0080-elements-1.js |
| makeKey | 1760 | 44 | — | 0080-elements-1.js |
| bindPress | 1807 | 26 | — | 0080-elements-1.js |
| openVarPop | 1836 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1850 | 1 | — | 0080-elements-1.js |
| symPage | 1854 | 22 | — | 0080-elements-1.js |
| symFields | 1877 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1894 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 1942 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 1965 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 1966 | 12 | — | 0080-elements-1.js |
| foldKeys | 1985 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2001 | 35 | — | 0080-elements-1.js |
| setPage | 2036 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2049 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2062 | 9 | — | 0080-elements-1.js |
| progOn | 2082 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2083 | 4 | — | 0080-elements-1.js |
| progType | 2088 | 7 | — | 0080-elements-1.js |
| progInt | 2096 | 5 | — | 0080-elements-1.js |
| progParts | 2101 | 11 | — | 0080-elements-1.js |
| progBand | 2113 | 10 | progEl | 0080-elements-1.js |
| progSave | 2123 | 1 | — | 0080-elements-1.js |
| rpnClean | 2139 | 9 | — | 0080-elements-1.js |
| rpnItem | 2149 | 8 | — | 0080-elements-1.js |
| rpnLine | 2158 | 1 | — | 0080-elements-1.js |
| rpnFill | 2160 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2167 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2174 | 1 | — | 0080-elements-1.js |
| rpnSave | 2176 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2177 | 1 | — | 0080-elements-1.js |
| rpnKey | 2181 | 7 | — | 0080-elements-1.js |
| rpnArg | 2191 | 14 | — | 0080-elements-1.js |
| rpnWork | 2208 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2218 | 1 | — | 0080-elements-1.js |
| rpnTake | 2219 | 15 | — | 0080-elements-1.js |
| rpnOp | 2234 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2259 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2270 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2281 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2287 | 7 | — | 0080-elements-1.js |
| rpnShown | 2298 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2311 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2342 | 6 | — | 0080-elements-1.js |
| progRefresh | 2349 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2354 | 37 | progSeq | 0080-elements-1.js |
| offerUndo | 2400 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2405 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2423 | 8 | — | 0080-elements-1.js |
| tgt | 2435 | 1 | — | 0080-elements-1.js |
| targetChanged | 2436 | 1 | — | 0080-elements-1.js |
| boxSelected | 2438 | 1 | — | 0080-elements-1.js |
| insert | 2439 | 32 | — | 0080-elements-1.js |
| naturalKey | 2476 | 17 | — | 0080-elements-1.js |
| naturalMove | 2495 | 11 | — | 0080-elements-1.js |
| mlOn | 2513 | 1 | — | 0080-elements-1.js |
| mlLoad | 2514 | 10 | — | 0080-elements-1.js |
| mlSetup | 2525 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2554 | 1 | — | 0080-elements-1.js |
| mlFromField | 2557 | 12 | — | 0080-elements-1.js |
| mlChanged | 2570 | 12 | — | 0080-elements-1.js |
| mlTidy | 2585 | 5 | — | 0080-elements-1.js |
| mlWords | 2591 | 5 | — | 0080-elements-1.js |
| mlTeX | 2601 | 15 | — | 0080-elements-1.js |
| mlInsert | 2617 | 11 | — | 0080-elements-1.js |
| mlAction | 2629 | 9 | — | 0080-elements-1.js |
| action | 2638 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2728 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2846 | 14 | — | 0080-elements-1.js |
| autosize | 2860 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2882 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2889 | 15 | — | 0080-elements-1.js |
| revealX | 2904 | 15 | — | 0080-elements-1.js |
| focusExpr | 2919 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 2937 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 2969 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 2985 | 7 | — | 0090-elements-2.js |
| normalizeField | 2992 | 7 | — | 0090-elements-2.js |
| noteField | 3009 | 9 | — | 0090-elements-2.js |
| stepField | 3018 | 13 | — | 0090-elements-2.js |
| syncTyping | 3033 | 1 | — | 0090-elements-2.js |
| exprChanged | 3034 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3055 | 1 | — | 0090-elements-2.js |
| updateMathView | 3059 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3089 | 8 | — | 0090-elements-2.js |
| mathMarks | 3100 | 9 | — | 0090-elements-2.js |
| naturalSource | 3112 | 8 | — | 0090-elements-2.js |
| revealAt | 3120 | 10 | — | 0090-elements-2.js |
| revealIn | 3131 | 5 | — | 0090-elements-2.js |
| inputNotes | 3166 | 72 | — | 0090-elements-2.js |
| withNotes | 3239 | 10 | — | 0090-elements-2.js |
| previewFor | 3251 | 25 | — | 0090-elements-2.js |
| runPreview | 3276 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3313 | 16 | — | 0090-elements-2.js |
| shownText | 3330 | 6 | — | 0090-elements-2.js |
| displayResult | 3336 | 6 | — | 0090-elements-2.js |
| copyResultText | 3344 | 5 | — | 0090-elements-2.js |
| latexOf | 3352 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3386 | 20 | — | 0090-elements-2.js |
| ungroupText | 3408 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3414 | 4 | — | 0090-elements-2.js |
| resultText | 3418 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3429 | 40 | — | 0090-elements-2.js |
| supText | 3482 | 1 | — | 0090-elements-2.js |
| topApprox | 3484 | 13 | — | 0090-elements-2.js |
| resultLines | 3498 | 7 | — | 0090-elements-2.js |
| hasUnits | 3506 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3511 | 7 | — | 0090-elements-2.js |
| numberNodes | 3521 | 41 | — | 0090-elements-2.js |
| plainInto | 3563 | 13 | — | 0090-elements-2.js |
| groupText | 3582 | 14 | — | 0090-elements-2.js |
| mathWords | 3600 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3664 | 8 | — | 0090-elements-2.js |
| mjLoad | 3678 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3698 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3735 | 7 | — | 0090-elements-2.js |
| showResult | 3742 | 20 | — | 0090-elements-2.js |
| fitLines | 3764 | 27 | — | 0090-elements-2.js |
| mathResult | 3797 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3937 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3938 | 6 | — | 0090-elements-2.js |
| endsOpen | 3945 | 1 | — | 0090-elements-2.js |
| localMessage | 3946 | 13 | — | 0090-elements-2.js |
| sayable | 3967 | 1 | — | 0090-elements-2.js |
| POLE | 3968 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 3969 | 1 | — | 0090-elements-2.js |
| typedCall | 3971 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 3982 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 3995 | 1 | — | 0100-giac-1.js |
| casKind | 3996 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4015 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4027 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4037 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4047 | 10 | — | 0100-giac-1.js |
| casHint | 4059 | 13 | — | 0100-giac-1.js |
| casLoad | 4075 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4079 | 9 | — | 0100-giac-1.js |
| casFailText | 4090 | 1 | — | 0100-giac-1.js |
| casPlain | 4097 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4098 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4103 | 6 | — | 0100-giac-1.js |
| casSame | 4111 | 5 | — | 0100-giac-1.js |
| casNum | 4132 | 6 | — | 0100-giac-1.js |
| casClose | 4140 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4145 | 1 | — | 0100-giac-1.js |
| listOf | 4146 | 1 | — | 0100-giac-1.js |
| casCheck | 4147 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4255 | 5 | — | 0100-giac-1.js |
| casDefinite | 4265 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4317 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4349 | 23 | — | 0100-giac-1.js |
| topSplit | 4373 | 9 | — | 0100-giac-1.js |
| casAngled | 4388 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4394 | 12 | — | 0100-giac-1.js |
| casTry | 4406 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4541 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4560 | 65 | — | 0100-giac-1.js |
| topArgs | 4626 | 10 | — | 0100-giac-1.js |
| engineForm | 4640 | 77 | — | 0100-giac-1.js |
| exactAgain | 4728 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4739 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4776 | 15 | — | 0100-giac-1.js |
| quantityName | 4791 | 1 | — | 0100-giac-1.js |
| dimText | 4793 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4805 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4810 | 25 | — | 0100-giac-1.js |
| showPreview | 4843 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4855 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4856 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4857 | 36 | — | 0100-giac-1.js |
| inchHint | 4896 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4907 | 1 | — | 0100-giac-1.js |
| symbolNote | 4910 | 20 | — | 0100-giac-1.js |
| inchNote | 4930 | 11 | — | 0100-giac-1.js |
| cutMessage | 4942 | 6 | — | 0100-giac-1.js |
| commit | 4960 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 4972 | 250 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5237 | 1 | — | 0100-giac-1.js |
| keptStale | 5238 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5240 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5244 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5251 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 5295 | 19 | — | 0100-giac-1.js |
| releaseKept | 5316 | 31 | kept | 0100-giac-1.js |
| keptCut | 5352 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5400 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5423 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5433 | 16 | — | 0100-giac-1.js |
| definitionMade | 5449 | 27 | — | 0100-giac-1.js |
| setInput | 5476 | 8 | — | 0100-giac-1.js |
| ansResolved | 5490 | 13 | — | 0110-giac-2.js |
| ansAgain | 5508 | 22 | ansLater | 0110-giac-2.js |
| announce | 5553 | 7 | — | 0110-giac-2.js |
| formBoxes | 5586 | 1 | — | 0110-giac-2.js |
| cfRow | 5588 | 1 | — | 0110-giac-2.js |
| cfCol | 5589 | 1 | — | 0110-giac-2.js |
| cfOp | 5590 | 1 | — | 0110-giac-2.js |
| cfBig | 5591 | 1 | — | 0110-giac-2.js |
| cfT | 5592 | 1 | — | 0110-giac-2.js |
| cfLbl | 5593 | 1 | — | 0110-giac-2.js |
| textWidth | 5693 | 1 | — | 0110-giac-2.js |
| cfTeX | 5695 | 1 | — | 0110-giac-2.js |
| renderTeX | 5696 | 4 | — | 0110-giac-2.js |
| scanBox | 5704 | 11 | — | 0110-giac-2.js |
| boxText | 5716 | 5 | — | 0110-giac-2.js |
| isName | 5721 | 1 | — | 0110-giac-2.js |
| asUnknown | 5724 | 5 | — | 0110-giac-2.js |
| formUnknown | 5732 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5734 | 9 | — | 0110-giac-2.js |
| formVar | 5744 | 5 | — | 0110-giac-2.js |
| formValue | 5749 | 10 | — | 0110-giac-2.js |
| eqNames | 5760 | 4 | — | 0110-giac-2.js |
| countEq | 5764 | 1 | — | 0110-giac-2.js |
| formProblems | 5766 | 36 | — | 0110-giac-2.js |
| formMissing | 5803 | 9 | — | 0110-giac-2.js |
| openForm | 5813 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5934 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 5996 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6020 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6070 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6074 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6109 | 7 | — | 0110-giac-2.js |
| showCellPos | 6116 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6121 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6149 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6159 | 1 | — | 0110-giac-2.js |
| buildEquations | 6160 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6194 | 2 | — | 0110-giac-2.js |
| removeEquation | 6196 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6207 | 6 | — | 0110-giac-2.js |
| eqSide | 6214 | 5 | — | 0110-giac-2.js |
| solveExpr | 6219 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6233 | 4 | — | 0110-giac-2.js |
| closeForm | 6237 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6249 | 4 | — | 0110-giac-2.js |
| focusBox | 6256 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6265 | 11 | — | 0110-giac-2.js |
| formEnter | 6279 | 17 | — | 0110-giac-2.js |
| formChanged | 6296 | 63 | — | 0110-giac-2.js |
| revealResult | 6363 | 14 | — | 0110-giac-2.js |
| formInsert | 6378 | 17 | — | 0110-giac-2.js |
| formCalculate | 6395 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6420 | 8 | — | 0110-giac-2.js |
| formRestore | 6428 | 8 | — | 0110-giac-2.js |
| formRemember | 6437 | 19 | — | 0110-giac-2.js |
| keepDraft | 6459 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6464 | 5 | — | 0110-giac-2.js |
| formStep | 6470 | 14 | — | 0110-giac-2.js |
| formClear | 6484 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6495 | 23 | — | 0110-giac-2.js |
| matrixCells | 6519 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6529 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6542 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6559 | 11 | — | 0110-giac-2.js |
| pasteValue | 6572 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6580 | 10 | — | 0110-giac-2.js |
| pastedValues | 6591 | 12 | — | 0110-giac-2.js |
| pasteText | 6605 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6611 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6678 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6687 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6716 | 27 | — | 0110-giac-2.js |
| parseBlock | 6743 | 17 | — | 0110-giac-2.js |
| formPaste | 6760 | 42 | — | 0110-giac-2.js |
| splitTop | 6804 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6815 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6858 | 8 | — | 0110-giac-2.js |
| hasX | 6872 | 1 | — | 0110-giac-2.js |
| hasVar | 6873 | 1 | — | 0110-giac-2.js |
| r6 | 6874 | 1 | — | 0110-giac-2.js |
| eqVars | 6875 | 4 | — | 0110-giac-2.js |
| formGraphable | 6879 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6899 | 11 | — | 0110-giac-2.js |
| around | 6910 | 1 | — | 0110-giac-2.js |
| pairText | 6911 | 1 | — | 0110-giac-2.js |
| formGraph | 6912 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 6996 | 11 | — | 0120-giac-3.js |
| plotSystem | 7008 | 15 | — | 0120-giac-3.js |
| matrixRows | 7034 | 15 | — | 0120-giac-3.js |
| graphRoute | 7049 | 32 | — | 0120-giac-3.js |
| graphOf | 7081 | 23 | — | 0120-giac-3.js |
| graphLabel | 7105 | 2 | — | 0120-giac-3.js |
| plottable | 7112 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7121 | 1 | — | 0120-giac-3.js |
| beforeClose | 7123 | 4 | — | 0120-giac-3.js |
| selectBox | 7129 | 17 | — | 0120-giac-3.js |
| firstPart | 7148 | 5 | — | 0120-giac-3.js |
| referenceParts | 7164 | 5 | — | 0120-giac-3.js |
| referenceText | 7169 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7170 | 1 | — | 0120-giac-3.js |
| lineRefs | 7171 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7172 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7194 | 18 | — | 0120-giac-3.js |
| insertText | 7215 | 7 | — | 0120-giac-3.js |
| wrapValue | 7222 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7236 | 7 | — | 0120-giac-3.js |
| roundHowText | 7244 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7250 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7275 | 4 | — | 0120-giac-3.js |
| halfUlp | 7280 | 5 | — | 0120-giac-3.js |
| keptValue | 7292 | 7 | — | 0120-giac-3.js |
| applyUnc | 7301 | 10 | — | 0120-giac-3.js |
| settlePM | 7315 | 1 | — | 0120-giac-3.js |
| settleUnc | 7320 | 21 | — | 0120-giac-3.js |
| pmRight | 7359 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7360 | 1 | — | 0120-giac-3.js |
| lossKind | 7361 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7376 | 1 | — | 0120-giac-3.js |
| lossFound | 7379 | 17 | — | 0120-giac-3.js |
| settleLoss | 7398 | 31 | — | 0120-giac-3.js |
| lossPreview | 7431 | 6 | — | 0120-giac-3.js |
| decParts | 7439 | 6 | — | 0120-giac-3.js |
| sigDigits | 7446 | 1 | — | 0120-giac-3.js |
| roundSig | 7448 | 12 | — | 0120-giac-3.js |
| decAgree | 7461 | 7 | — | 0120-giac-3.js |
| curPrecision | 7469 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7473 | 1 | — | 0120-giac-3.js |
| ansBack | 7489 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7508 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7511 | 1 | — | 0120-giac-3.js |
| bigTried | 7512 | 1 | — | 0120-giac-3.js |
| hpGet | 7513 | 1 | — | 0120-giac-3.js |
| selUnc | 7517 | 5 | — | 0120-giac-3.js |
| lineUsable | 7523 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7525 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7529 | 5 | — | 0120-giac-3.js |
| refApprox | 7535 | 10 | — | 0120-giac-3.js |
| refineRefs | 7549 | 30 | — | 0120-giac-3.js |
| lineAgain | 7584 | 1 | — | 0120-giac-3.js |
| bigExact | 7585 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7627 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7639 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7645 | 4 | — | 0120-giac-3.js |
| insertResult | 7650 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7688 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7697 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7699 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7705 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7706 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7714 | 1 | — | 0120-giac-3.js |
| renderHistory | 7722 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7761 | 4 | — | 0120-giac-3.js |
| drawOlder | 7765 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7780 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7784 | 12 | — | 0120-giac-3.js |
| historyItem | 7797 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7860 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7886 | 16 | — | 0120-giac-3.js |
| oneItems | 7907 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7908 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7909 | 11 | — | 0120-giac-3.js |
| oneLines | 7920 | 14 | — | 0120-giac-3.js |
| edgeFade | 7936 | 6 | — | 0120-giac-3.js |
| fadeSel | 7946 | 1 | — | 0120-giac-3.js |
| fadesIn | 7947 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7960 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7969 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7995 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8046 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8047 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8055 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8089 | 89 | — | 0120-giac-3.js |
| functionOfX | 8181 | 8 | — | 0120-giac-3.js |
| outerParens | 8190 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8209 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8268 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8278 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8288 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8301 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8305 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8317 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8328 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8331 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8351 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8357 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8358 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8365 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8392 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8412 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8522 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8564 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8753 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8818 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8850 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8870 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9982 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9994 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10017 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10020 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10024 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10041 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10042 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10054 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10065 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10127 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10166 | 114 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 10281 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10323 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10330 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10331 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10344 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10345 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10346 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10352 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10378 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10386 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10452 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10494 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10503 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10512 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10521 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10531 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10545 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10561 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10566 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10578 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10579 | 1 | — | 0150-a-line-of-the.js |
| quoted | 10580 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10581 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10582 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10586 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10589 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10600 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10601 | 11 | — | 0150-a-line-of-the.js |
| editRefs | 10616 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10630 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10631 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10633 | 30 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10668 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10684 | 15 | — | 0150-a-line-of-the.js |
| isAnsNow | 10702 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10703 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10714 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10727 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10761 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10774 | 139 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10914 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10923 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10940 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10949 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10970 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10976 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10997 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11003 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11013 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11028 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11060 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11065 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11104 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11123 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11167 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11234 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11242 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11262 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11267 | 14 | — | 0160-examples.js |
| runStarter | 11281 | 6 | nextOpts | 0160-examples.js |
| useExample | 11429 | 5 | — | 0160-examples.js |
| openExamples | 11434 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11468 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11503 | 7 | — | 0170-catalogs.js |
| catName | 11547 | 1 | — | 0170-catalogs.js |
| openCatalog | 11666 | 73 | — | 0170-catalogs.js |
| catalogRow | 11739 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11772 | 11 | — | 0170-catalogs.js |
| useItem | 11783 | 5 | — | 0170-catalogs.js |
| unitText | 11825 | 5 | — | 0170-catalogs.js |
| loadSugData | 11830 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11837 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11865 | 16 | — | 0170-catalogs.js |
| lookupUnit | 11881 | 15 | — | 0170-catalogs.js |
| unitsIn | 11898 | 14 | — | 0170-catalogs.js |
| unitNote | 11912 | 1 | — | 0170-catalogs.js |
| conversionChips | 11914 | 13 | — | 0170-catalogs.js |
| nameChips | 11929 | 40 | — | 0170-catalogs.js |
| unitCategory | 11970 | 4 | — | 0170-catalogs.js |
| showSuggest | 11974 | 11 | — | 0170-catalogs.js |
| applySuggest | 11986 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12007 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12047 | 62 | — | 0170-catalogs.js |
| argContext | 12114 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12132 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12167 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12195 | 1 | — | 0180-plot.js |
| topParts | 12197 | 12 | — | 0180-plot.js |
| topEquals | 12210 | 9 | — | 0180-plot.js |
| lineItems | 12222 | 28 | — | 0180-plot.js |
| equal2dKey | 12254 | 1 | — | 0180-plot.js |
| equal2dFor | 12255 | 9 | — | 0180-plot.js |
| plotItems | 12264 | 7 | — | 0180-plot.js |
| itemDefines | 12274 | 1 | — | 0180-plot.js |
| boxKind | 12287 | 1 | — | 0180-plot.js |
| tRange | 12289 | 1 | — | 0180-plot.js |
| sampleCurve | 12291 | 27 | — | 0180-plot.js |
| marchCells | 12320 | 48 | — | 0180-plot.js |
| gridAxis | 12368 | 1 | — | 0180-plot.js |
| computeImplicit | 12370 | 45 | — | 0180-plot.js |
| implicitWindow | 12416 | 8 | — | 0180-plot.js |
| shownExpr | 12427 | 1 | — | 0180-plot.js |
| setItems | 12428 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12468 | 1 | — | 0190-sliders.js |
| sliderLetters | 12470 | 13 | — | 0190-sliders.js |
| withSliders | 12484 | 4 | — | 0190-sliders.js |
| sliderOf | 12491 | 9 | — | 0190-sliders.js |
| sliderSet | 12500 | 5 | — | 0190-sliders.js |
| sliderNum | 12506 | 5 | — | 0190-sliders.js |
| sliderValues | 12511 | 5 | — | 0190-sliders.js |
| sliderShown | 12516 | 1 | — | 0190-sliders.js |
| sliderBox | 12519 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12645 | 22 | — | 0190-sliders.js |
| sliderGif | 12669 | 39 | — | 0190-sliders.js |
| frameWithBand | 12709 | 12 | — | 0190-sliders.js |
| closedCurve | 12723 | 6 | — | 0190-sliders.js |
| selfCrossings | 12735 | 35 | — | 0190-sliders.js |
| crossesItself | 12770 | 38 | — | 0190-sliders.js |
| overlapShare | 12811 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12847 | 1 | — | 0190-sliders.js |
| curveValue | 12848 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12862 | 23 | — | 0190-sliders.js |
| computeCurves | 12885 | 9 | — | 0190-sliders.js |
| curvesBox | 12895 | 8 | — | 0190-sliders.js |
| drawCurves | 12903 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12923 | 10 | — | 0190-sliders.js |
| openPlot | 12933 | 189 | — | 0190-sliders.js |
| openPlotWith | 13130 | 30 | — | 0190-sliders.js |
| askEngine | 13166 | 4 | — | 0190-sliders.js |
| numValue | 13174 | 4 | — | 0190-sliders.js |
| exactText | 13179 | 4 | — | 0190-sliders.js |
| applyPending | 13184 | 35 | — | 0190-sliders.js |
| compute | 13219 | 90 | — | 0190-sliders.js |
| autoView | 13309 | 50 | — | 0190-sliders.js |
| ctlRoom | 13360 | 4 | — | 0190-sliders.js |
| withoutRoom | 13365 | 5 | — | 0190-sliders.js |
| gifRoom | 13371 | 5 | — | 0190-sliders.js |
| niceStep | 13376 | 6 | — | 0190-sliders.js |
| engineNum | 13383 | 3 | — | 0190-sliders.js |
| fmt | 13387 | 7 | — | 0190-sliders.js |
| gridValues | 13396 | 8 | — | 0190-sliders.js |
| viewOk | 13405 | 4 | — | 0190-sliders.js |
| draw | 13409 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13520 | 27 | — | 0190-sliders.js |
| shortValue | 13549 | 10 | — | 0190-sliders.js |
| zoom | 13559 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13590 | 134 | — | 0190-sliders.js |
| showPoint | 13724 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13750 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 13799 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13800 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13805 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13821 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13825 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13826 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13841 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13867 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13874 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13889 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13930 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13934 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13935 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13937 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13946 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13957 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13968 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13979 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14003 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14016 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14037 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14044 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14051 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14070 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14088 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14090 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14103 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14130 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14132 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14137 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14150 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14158 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14160 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14179 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14202 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14208 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14215 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14234 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14260 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14272 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14285 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14292 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14293 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14295 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14296 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14302 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14319 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14346 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14414 | 56 | — | 0230-area.js |
| syncAreaBox | 14471 | 8 | — | 0230-area.js |
| setAreaOpen | 14481 | 11 | — | 0230-area.js |
| revToggled | 14494 | 11 | — | 0230-area.js |
| revFailed | 14513 | 6 | — | 0230-area.js |
| revLit | 14519 | 1 | — | 0230-area.js |
| revTo3d | 14520 | 25 | — | 0230-area.js |
| revHint | 14547 | 5 | — | 0230-area.js |
| revReady | 14554 | 7 | — | 0230-area.js |
| buildShapes | 14565 | 27 | — | 0230-area.js |
| buildShapes2d | 14592 | 1 | — | 0230-area.js |
| drawShape2d | 14595 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14606 | 19 | — | 0230-area.js |
| areaG | 14625 | 1 | — | 0230-area.js |
| areaTyped | 14629 | 1 | — | 0230-area.js |
| areaPairChanged | 14630 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14697 | 16 | — | 0230-area.js |
| findCrossings | 14715 | 32 | — | 0230-area.js |
| niceNumber | 14749 | 14 | — | 0230-area.js |
| short | 14763 | 1 | — | 0230-area.js |
| numberPart | 14765 | 4 | — | 0230-area.js |
| splitRoots | 14770 | 8 | — | 0230-area.js |
| computeArea | 14781 | 10 | — | 0230-area.js |
| areaKey | 14792 | 4 | — | 0230-area.js |
| showAreaMode | 14796 | 7 | — | 0230-area.js |
| setAreaMode | 14803 | 11 | — | 0230-area.js |
| revealArea | 14815 | 9 | — | 0230-area.js |
| computeAreaOnly | 14825 | 72 | — | 0230-area.js |
| numberPartVec | 14897 | 1 | — | 0230-area.js |
| seriesY | 14900 | 11 | — | 0230-area.js |
| drawArea | 14911 | 88 | — | 0230-area.js |
| fmtK | 15000 | 5 | — | 0230-area.js |
| revState | 15006 | 4 | — | 0230-area.js |
| revUndoable | 15010 | 12 | — | 0230-area.js |
| revRestore | 15022 | 7 | — | 0230-area.js |
| revOpen | 15030 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15049 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15050 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15052 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15056 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15066 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15069 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15082 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15116 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15123 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15131 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15151 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15161 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15165 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15220 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15222 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15360 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15387 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15467 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15609 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15641 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15654 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15670 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15671 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15673 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15685 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15698 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15705 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15709 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15720 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15926 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15943 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16109 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16127 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16130 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16154 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16174 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16181 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16206 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16219 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16285 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16399 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16434 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16447 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16476 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16498 | 1 | — | 0260-volume.js |
| shapeTo3d | 16500 | 7 | — | 0260-volume.js |
| buildVolume3d | 16507 | 141 | — | 0260-volume.js |
| volumeAuto | 16650 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16662 | 6 | — | 0260-volume.js |
| drawSphere | 16670 | 25 | — | 0260-volume.js |
| clearVolume | 16696 | 8 | — | 0260-volume.js |
| setVolumeShade | 16706 | 14 | — | 0260-volume.js |
| solidNow | 16728 | 7 | — | 0260-volume.js |
| showSolidValues | 16735 | 17 | — | 0260-volume.js |
| solidRefresh | 16753 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16758 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16765 | 30 | — | 0260-volume.js |
| volumeSetup | 16796 | 10 | — | 0260-volume.js |
| realRegion | 16816 | 9 | — | 0260-volume.js |
| findRealRegion | 16825 | 58 | — | 0260-volume.js |
| signChanges | 16884 | 9 | — | 0260-volume.js |
| polar | 16893 | 1 | — | 0260-volume.js |
| regionExpr | 16896 | 6 | — | 0260-volume.js |
| regionNumeric | 16904 | 10 | — | 0260-volume.js |
| regionDigits | 16915 | 1 | — | 0260-volume.js |
| regionExact | 16921 | 1 | — | 0260-volume.js |
| regionIntegral | 16924 | 9 | — | 0260-volume.js |
| aboutValue | 16934 | 1 | — | 0260-volume.js |
| computeVolume | 16937 | 32 | — | 0260-volume.js |
| encOffer | 16972 | 9 | — | 0260-volume.js |
| computeSurface | 16983 | 64 | — | 0260-volume.js |
| encD | 17070 | 1 | — | 0260-volume.js |
| encGrid | 17072 | 5 | — | 0260-volume.js |
| encParts | 17078 | 22 | — | 0260-volume.js |
| encEdge | 17102 | 14 | — | 0260-volume.js |
| nearSimples | 17117 | 12 | — | 0260-volume.js |
| nearSimple | 17129 | 1 | — | 0260-volume.js |
| shiftSq | 17131 | 1 | — | 0260-volume.js |
| encValues | 17133 | 1 | — | 0260-volume.js |
| encRound | 17135 | 39 | — | 0260-volume.js |
| encRect | 17176 | 33 | — | 0260-volume.js |
| encSum | 17211 | 28 | — | 0260-volume.js |
| encNumeric | 17241 | 6 | — | 0260-volume.js |
| encText | 17248 | 12 | — | 0260-volume.js |
| encExpr | 17262 | 13 | — | 0260-volume.js |
| encIntegral | 17277 | 20 | — | 0260-volume.js |
| encRegion | 17300 | 34 | — | 0260-volume.js |
| computeEnclosed | 17335 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17425 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17426 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17440 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17457 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17459 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17558 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17630 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17647 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17647 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17649 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17656 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17671 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17679 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17685 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17719 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17729 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17740 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17824 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17830 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17848 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17921 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17923 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17932 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17957 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17988 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18054 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18074 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18087 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18098 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18099 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18105 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18155 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18156 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18162 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18186 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18195 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18226 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18233 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18236 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18243 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18261 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18265 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18288 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18295 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18300 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18301 | 176 | — | 0290-3d-plot-1.js |
| zRange3d | 18478 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18491 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18541 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18549 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18565 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18599 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18617 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18618 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18625 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18631 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18643 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18648 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18663 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18682 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18703 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18753 | 10 | — | 0290-3d-plot-1.js |
| labText | 18764 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18767 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18768 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18779 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18794 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18799 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18818 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18833 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18862 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18864 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18866 | 1 | — | 0290-3d-plot-1.js |
| digits | 18868 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18878 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18882 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18889 | 29 | — | 0290-3d-plot-1.js |
| digText | 18919 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18928 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18930 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18932 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18936 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18948 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19028 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19037 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19053 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19060 | 164 | — | 0290-3d-plot-1.js |
| legend3d | 19227 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19254 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19283 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19304 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19316 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19329 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19342 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19402 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19405 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19434 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19512 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19543 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19585 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19631 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19638 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19644 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19653 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19658 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19664 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19665 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19666 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19670 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19671 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19672 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19680 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19732 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19756 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19813 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19843 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19874 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19898 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19905 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19960 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19967 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20178 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20197 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20240 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20243 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20244 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20246 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20250 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20256 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20371 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20419 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20439 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20574 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20587 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20644 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20765 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20930 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20973 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21173 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21194 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21196 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21207 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21226 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21257 | 1 | — | 0310-3d-plot-3.js |
| pp | 21259 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21262 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21269 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21279 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21286 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21324 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21364 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21372 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21379 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21409 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21411 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21418 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21435 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21449 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21524 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21639 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21709 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21738 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21791 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21816 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21875 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21887 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22139 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22143 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22926 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22939 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22960 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22991 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23211 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23212 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23214 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23223 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23224 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23226 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23229 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23230 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23236 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23247 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23248 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23261 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23294 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23306 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23326 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23349 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23373 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23394 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23409 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23429 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23454 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23464 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23487 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23516 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24038 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24044 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24046 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24065 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24123 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24127 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24133 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24141 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24153 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24353 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24356 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24359 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24360 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24361 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24387 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24394 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24406 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24415 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24435 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24458 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24464 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24468 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24487 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24525 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24569 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24603 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24605 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24606 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24612 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24614 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24626 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24639 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24651 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24662 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24681 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24694 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24716 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24723 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24735 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24740 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24785 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24813 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24828 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24865 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24933 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 25142 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25167 | 14 | — | 0380-user-definitions.js |
| noteNames | 25182 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25198 | 26 | — | 0380-user-definitions.js |
| renameDef | 25228 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25237 | 1 | — | 0380-user-definitions.js |
| openDefs | 25238 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25385 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25393 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25412 | 9 | — | 0390-exchange-rates.js |
| openRates | 25421 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25455 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25465 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25466 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25475 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25486 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25496 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25540 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25560 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 25571 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25584 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25597 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25598 | 30 | selSeq | 0400-history-search-selection.js |
| selKey | 25633 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25634 | 13 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25648 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25672 | 4 | — | 0400-history-search-selection.js |
| answerNumber | 25676 | 16 | — | 0400-history-search-selection.js |
| valueNumber | 25695 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 25703 | 12 | — | 0400-history-search-selection.js |
| selMore | 25715 | 69 | — | 0400-history-search-selection.js |
| numbersTo | 25785 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25790 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25801 | 5 | — | 0400-history-search-selection.js |
| tableAnswer | 25806 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 25822 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 25831 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25856 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25881 | 12 | — | 0410-memory-keys.js |
| showMemory | 25893 | 6 | — | 0410-memory-keys.js |
| memOp | 25905 | 17 | memory | 0410-memory-keys.js |
| memRecall | 25922 | 3 | — | 0410-memory-keys.js |
| memAdd | 25925 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 25975 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 25992 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26002 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26008 | 5 | — | 0420-what-is-new.js |
| closeNews | 26015 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26016 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26061 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26084 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26085 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26088 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26099 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26101 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26130 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26140 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26145 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26154 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26204 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26206 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26222 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26231 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26240 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26258 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26280 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26298 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26307 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26324 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26327 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26333 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26342 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26352 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26363 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26386 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26407 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26408 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26422 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26428 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26434 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26449 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26553 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26560 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26588 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26594 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26603 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26610 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26619 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26624 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26629 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26630 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26631 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26640 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26645 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26656 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26663 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26687 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26690 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26707 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26738 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26745 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26748 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26751 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26755 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26766 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26785 | 213 | — | 0440-everyday-calculations.js |
| showTable | 27000 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27018 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27020 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27028 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27031 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27040 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27047 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27054 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27082 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27083 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27087 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27099 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27113 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27175 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27208 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27297 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27310 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27343 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27406 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27408 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27444 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27451 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27453 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27454 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27456 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27456 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27457 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27459 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27461 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27462 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27465 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27469 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27469 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27471 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27472 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27473 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27475 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27477 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27490 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27496 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27499 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27500 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27504 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27565 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27575 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27585 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27688 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27763 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27813 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27886 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27926 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27931 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27937 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 27995 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28002 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28004 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28024 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28025 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28026 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28028 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28031 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28032 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28078 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28093 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28097 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28103 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28109 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28155 | 1 | — | 0450-conversion.js |
| fuelFrom | 28156 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28159 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28178 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28180 | 5 | — | 0460-statistics-1.js |
| statNum | 28186 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28201 | 5 | — | 0460-statistics-1.js |
| statVal | 28210 | 4 | — | 0460-statistics-1.js |
| statPlain | 28221 | 16 | — | 0460-statistics-1.js |
| statTextTo | 28242 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28254 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28265 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28278 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28285 | 4 | — | 0460-statistics-1.js |
| statMedian | 28295 | 1 | — | 0460-statistics-1.js |
| statSum | 28299 | 5 | — | 0460-statistics-1.js |
| statOne | 28305 | 17 | — | 0460-statistics-1.js |
| allSame | 28325 | 1 | — | 0460-statistics-1.js |
| statLine | 28328 | 17 | — | 0460-statistics-1.js |
| statR2 | 28347 | 10 | — | 0460-statistics-1.js |
| statModels | 28358 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28477 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28487 | 14 | — | 0460-statistics-1.js |
| slipKey | 28529 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28531 | 155 | — | 0460-statistics-1.js |
| importDecode | 28701 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28718 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28739 | 7 | — | 0460-statistics-1.js |
| importParse | 28747 | 33 | — | 0460-statistics-1.js |
| importFailText | 28780 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28791 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28806 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28881 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28905 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28911 | 2 | — | 0460-statistics-1.js |
| noteWord | 28914 | 1 | — | 0460-statistics-1.js |
| noteUses | 28916 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28925 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29576 | 9 | — | 0460-statistics-1.js |
| DISTS | 29586 | 7 | — | 0460-statistics-1.js |
| distCheck | 29595 | 7 | — | 0460-statistics-1.js |
| distPdf | 29603 | 14 | — | 0460-statistics-1.js |
| distMoments | 29635 | 7 | — | 0470-statistics-2.js |
| distRange | 29642 | 8 | — | 0470-statistics-2.js |
| distExpr | 29656 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29673 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29716 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29744 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29760 | 8 | — | 0470-statistics-2.js |
| tickNum | 29768 | 1 | — | 0470-statistics-2.js |
| binStep | 29772 | 10 | — | 0470-statistics-2.js |
| statPoly | 29783 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29804 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29806 | 1 | — | 0470-statistics-2.js |
| statsNow | 29812 | 1 | — | 0470-statistics-2.js |
| statsWith | 29816 | 6 | — | 0470-statistics-2.js |
| statOneDec | 29827 | 20 | — | 0470-statistics-2.js |
| statSqrt | 29850 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 29864 | 734 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30598 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 30961 | 1 | — | 0480-tools-1.js |
| toolMatches | 30962 | 6 | — | 0480-tools-1.js |
| toolTexts | 30973 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 30986 | 1 | — | 0480-tools-1.js |
| loadIT0 | 30995 | 4 | — | 0480-tools-1.js |
| toolMoment | 31004 | 1 | — | 0480-tools-1.js |
| toolCopy | 31005 | 1 | — | 0480-tools-1.js |
| toolKeep | 31006 | 1 | — | 0480-tools-1.js |
| toolMemo | 31008 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31009 | 1 | — | 0480-tools-1.js |
| itApi | 31010 | 8 | — | 0480-tools-1.js |
| loadCAD | 31019 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31025 | 4 | — | 0480-tools-1.js |
| cadApi | 31029 | 12 | — | 0480-tools-1.js |
| openCAD | 31041 | 4 | — | 0480-tools-1.js |
| pickCad | 31047 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31072 | 8 | — | 0480-tools-1.js |
| cadArrived | 31080 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 31107 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31110 | 4 | — | 0480-tools-1.js |
| arApi | 31116 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31123 | 3 | — | 0480-tools-1.js |
| loadTech | 31129 | 4 | — | 0480-tools-1.js |
| jsonOf | 31133 | 1 | — | 0480-tools-1.js |
| techApi | 31134 | 23 | — | 0480-tools-1.js |
| openTech | 31157 | 3 | — | 0480-tools-1.js |
| addToolLine | 31162 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31175 | 1 | — | 0480-tools-1.js |
| itKindOf | 31180 | 15 | — | 0480-tools-1.js |
| itWork | 31195 | 4 | — | 0480-tools-1.js |
| itPreview | 31200 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 31209 | 8 | — | 0480-tools-1.js |
| updateItBand | 31220 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31236 | 3 | — | 0480-tools-1.js |
| useTool | 31239 | 11 | — | 0480-tools-1.js |
| toolRow | 31250 | 5 | — | 0480-tools-1.js |
| openTools | 31255 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31298 | 2 | — | 0480-tools-1.js |
| PV | 31301 | 23 | — | 0480-tools-1.js |
| PHYS | 31326 | 144 | — | 0480-tools-1.js |
| sigDigits | 31471 | 8 | — | 0480-tools-1.js |
| sigRound | 31481 | 13 | — | 0480-tools-1.js |
| unitShow | 31495 | 1 | — | 0480-tools-1.js |
| supNum | 31496 | 1 | — | 0480-tools-1.js |
| unitDim | 31499 | 8 | — | 0480-tools-1.js |
| physValue | 31509 | 11 | — | 0480-tools-1.js |
| physParse | 31521 | 6 | — | 0480-tools-1.js |
| physSolve | 31528 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31568 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 31765 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31766 | 1 | — | 0480-tools-1.js |
| prRng | 31769 | 5 | — | 0480-tools-1.js |
| prGcd | 31774 | 1 | — | 0480-tools-1.js |
| prQ | 31775 | 1 | — | 0480-tools-1.js |
| prQtext | 31776 | 1 | — | 0480-tools-1.js |
| prPoly | 31779 | 9 | — | 0480-tools-1.js |
| prMake | 31789 | 75 | — | 0480-tools-1.js |
| prSteps | 31865 | 1 | — | 0480-tools-1.js |
| prAsk | 31866 | 6 | — | 0480-tools-1.js |
| prAnswer | 31873 | 8 | — | 0480-tools-1.js |
| prParts | 31882 | 7 | — | 0480-tools-1.js |
| prJudge | 31890 | 23 | — | 0480-tools-1.js |
| prHint | 31914 | 11 | — | 0480-tools-1.js |
| prRedo | 31925 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 31926 | 1 | — | 0480-tools-1.js |
| prRedoDel | 31927 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 31931 | 2 | — | 0480-tools-1.js |
| prIsIT | 31933 | 1 | — | 0480-tools-1.js |
| prSub | 31934 | 1 | — | 0480-tools-1.js |
| prGroup4 | 31935 | 1 | — | 0480-tools-1.js |
| prMakeIT | 31936 | 76 | — | 0480-tools-1.js |
| prAskIT | 32012 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32038 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32050 | 18 | — | 0480-tools-1.js |
| prHintIT | 32069 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32097 | 32 | — | 0480-tools-1.js |
| itGoName | 32245 | 6 | — | 0490-tools-2.js |
| itGo | 32251 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32256 | 23 | — | 0490-tools-2.js |
| openITIndex | 32279 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32293 | 13 | — | 0490-tools-2.js |
| prPrint | 32306 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32316 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32426 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32510 | 1 | — | 0490-tools-2.js |
| cardOf | 32519 | 1 | — | 0490-tools-2.js |
| levelName | 32520 | 1 | — | 0490-tools-2.js |
| openLearn | 32521 | 30 | — | 0490-tools-2.js |
| cardGraph | 32552 | 34 | — | 0490-tools-2.js |
| cardExample | 32589 | 18 | — | 0490-tools-2.js |
| cardSection | 32607 | 1 | — | 0490-tools-2.js |
| symLearned | 32624 | 1 | — | 0490-tools-2.js |
| symDictInto | 32625 | 26 | — | 0490-tools-2.js |
| symExample | 32653 | 5 | — | 0490-tools-2.js |
| symSlider | 32659 | 25 | — | 0490-tools-2.js |
| openSymCard | 32685 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32712 | 33 | — | 0490-tools-2.js |
| openCard | 32746 | 34 | — | 0490-tools-2.js |
| autoArgs | 32781 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32791 | 27 | — | 0490-tools-2.js |
| keyWhere | 32822 | 8 | — | 0490-tools-2.js |
| howShown | 32830 | 1 | — | 0490-tools-2.js |
| howGo | 32831 | 1 | — | 0490-tools-2.js |
| howRow | 32832 | 9 | — | 0490-tools-2.js |
| cardForLine | 32842 | 24 | — | 0490-tools-2.js |
| cardKeys | 32867 | 1 | — | 0490-tools-2.js |
| cardHow | 32872 | 7 | — | 0490-tools-2.js |
| lsE | 32880 | 1 | — | 0490-tools-2.js |
| lsS | 32881 | 1 | — | 0490-tools-2.js |
| lessonFill | 32892 | 10 | — | 0490-tools-2.js |
| prHow | 32903 | 1 | — | 0490-tools-2.js |
| unitSheet | 32906 | 10 | — | 0490-tools-2.js |
| newestLine | 32919 | 1 | — | 0490-tools-2.js |
| openToolId | 32920 | 1 | — | 0490-tools-2.js |
| open3dTry | 32921 | 7 | — | 0490-tools-2.js |
| needLine | 32928 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 32929 | 36 | — | 0490-tools-2.js |
| openAppCard | 32965 | 9 | — | 0490-tools-2.js |
| ownFormulas | 32984 | 4 | — | 0490-tools-2.js |
| openAreaTool | 32989 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 32997 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33009 | 8 | — | 0500-lists.js |
| openLists | 33017 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33027 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33086 | 2 | — | 0510-result-actions.js |
| copyActs | 33088 | 1 | — | 0510-result-actions.js |
| valueSheet | 33089 | 6 | — | 0510-result-actions.js |
| resultSheet | 33097 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33111 | 7 | — | 0510-result-actions.js |
| keepResult | 33123 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33290 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33492 | 33 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33527 | 10 | — | 0520-settings.js |
| fitBar | 33541 | 8 | — | 0520-settings.js |
| setPrecisionNow | 33552 | 10 | — | 0520-settings.js |
| precisionSheet | 33563 | 14 | — | 0520-settings.js |
| cycle | 33577 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33603 | 5 | — | 0530-about.js |
| shareApp | 33609 | 6 | — | 0530-about.js |
| sendFeedback | 33617 | 9 | — | 0530-about.js |
| openAbout | 33626 | 51 | — | 0530-about.js |
| loadLicenses | 33678 | 10 | — | 0530-about.js |
| openLicenses | 33688 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 33718 | 1 | — | 0540-pro.js |
| proPrompt | 33724 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33761 | 5 | — | 0540-pro.js |
| openTerms | 33769 | 1 | — | 0540-pro.js |
| cautionLine | 33775 | 4 | — | 0540-pro.js |
| joinSentences | 33780 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33785 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33797 | 1 | — | 0540-pro.js |
| PRO_LINE | 33799 | 24 | — | 0540-pro.js |
| PRO_INFO | 33824 | 32 | — | 0540-pro.js |
| proFeatures | 33860 | 7 | — | 0540-pro.js |
| proIco | 33890 | 6 | — | 0540-pro.js |
| freeFeatures | 33897 | 6 | — | 0540-pro.js |
| openPro | 33903 | 7 | — | 0540-pro.js |
| proStrip | 33914 | 18 | — | 0540-pro.js |
| fillPro | 33932 | 78 | — | 0540-pro.js |
| buyPro | 34010 | 4 | — | 0540-pro.js |
| restorePro | 34014 | 5 | — | 0540-pro.js |
| proChanged | 34020 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34036 | 30 | — | 0550-export.js |
| plainNumber | 34071 | 10 | — | 0550-export.js |
| clearHistImport | 34089 | 4 | histImport | 0550-export.js |
| importHistory | 34093 | 6 | histImport | 0550-export.js |
| csvContext | 34114 | 6 | — | 0550-export.js |
| readContext | 34120 | 13 | — | 0550-export.js |
| mapSnapshot | 34133 | 1 | — | 0550-export.js |
| fitFormOk | 34138 | 1 | — | 0550-export.js |
| histArith | 34144 | 28 | — | 0550-export.js |
| histValueOk | 34172 | 1 | — | 0550-export.js |
| histDec | 34180 | 1 | — | 0550-export.js |
| histKindCell | 34188 | 1 | — | 0550-export.js |
| histValueCell | 34195 | 1 | — | 0550-export.js |
| histSolFits | 34198 | 9 | — | 0550-export.js |
| histValueFits | 34210 | 21 | — | 0550-export.js |
| histToolFromFile | 34235 | 15 | — | 0550-export.js |
| histKeyExpr | 34251 | 1 | — | 0550-export.js |
| histFromComma | 34253 | 7 | — | 0550-export.js |
| histFromFile | 34264 | 6 | — | 0550-export.js |
| histExprFromFile | 34273 | 4 | — | 0550-export.js |
| histMinute | 34279 | 1 | — | 0550-export.js |
| histFileSame | 34292 | 24 | — | 0550-export.js |
| histAnswerKey | 34319 | 6 | — | 0550-export.js |
| histSameLine | 34325 | 13 | — | 0550-export.js |
| histMergeOk | 34341 | 1 | — | 0550-export.js |
| renumberRead | 34346 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34361 | 6 | — | 0550-export.js |
| parseHistoryFile | 34368 | 91 | — | 0550-export.js |
| histLoss | 34472 | 1 | — | 0550-export.js |
| histCsvKey | 34473 | 1 | — | 0550-export.js |
| readHistoryFile | 34482 | 85 | histPinned | 0550-export.js |
| historyFileText | 34571 | 1 | — | 0550-export.js |
| exportHistory | 34574 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34605 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34610 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34618 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34628 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34634 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34643 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34661 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34691 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34714 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34721 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 34756 | 7 | — | 0570-back-pause.js |
| resetKeys | 34767 | 20 | — | 0570-back-pause.js |
| resetSheet | 34787 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 34812 | 12 | — | 0570-back-pause.js |
| undoReady | 34826 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 34830 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 34832 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 34835 | 7 | — | 0570-back-pause.js |
| resetAll | 34842 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 34872 | 5 | — | 0570-back-pause.js |
| putBackDefs | 34878 | 10 | — | 0570-back-pause.js |
| resetUndo | 34888 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 34948 | 7 | — | 0570-back-pause.js |
| backupPartOf | 34957 | 9 | — | 0570-back-pause.js |
| plainObj | 34966 | 1 | — | 0570-back-pause.js |
| nameOk | 34968 | 1 | — | 0570-back-pause.js |
| textOk | 34969 | 1 | — | 0570-back-pause.js |
| defVarOk | 34970 | 1 | — | 0570-back-pause.js |
| defFuncOk | 34971 | 1 | — | 0570-back-pause.js |
| symIdsOk | 34974 | 2 | — | 0570-back-pause.js |
| backupValue | 34977 | 51 | — | 0570-back-pause.js |
| backupCheck | 35031 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35080 | 4 | — | 0570-back-pause.js |
| utf8Size | 35105 | 10 | — | 0570-back-pause.js |
| megabytes | 35115 | 1 | — | 0570-back-pause.js |
| groupedInt | 35116 | 1 | — | 0570-back-pause.js |
| backupOver | 35118 | 35 | — | 0570-back-pause.js |
| backupData | 35154 | 23 | — | 0570-back-pause.js |
| backupExport | 35177 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35214 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35228 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35246 | 13 | — | 0570-back-pause.js |
| backupArrived | 35260 | 7 | — | 0570-back-pause.js |
| backupSheet | 35268 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35298 | 12 | — | 0570-back-pause.js |
| backupApply | 35310 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35358 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35359 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35392 | 3 | — | 0580-boot.js |
| activeSkin | 35395 | 1 | — | 0580-boot.js |
| skinFace | 35397 | 6 | — | 0580-boot.js |
| openSettingAt | 35404 | 8 | — | 0580-boot.js |
| openThemes | 35413 | 5 | — | 0580-boot.js |
| closeSkinTip | 35423 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35424 | 21 | skinTip | 0580-boot.js |
| tellBars | 35448 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35458 | 7 | — | 0580-boot.js |
| addKeyHint | 35466 | 4 | — | 0580-boot.js |
| syncKeyHints | 35470 | 6 | — | 0580-boot.js |
| fitKeyHints | 35478 | 13 | — | 0580-boot.js |
| applyTheme | 35492 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35523 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35547 | 20 | — | 0580-boot.js |
| chooseLanguage | 35570 | 5 | — | 0580-boot.js |
| langAutoLabel | 35576 | 5 | — | 0580-boot.js |
| langAutoNote | 35581 | 1 | — | 0580-boot.js |
| setLanguage | 35582 | 25 | — | 0580-boot.js |
| boot | 35631 | 28 | — | 0580-boot.js |
| startupMark | 35664 | 8 | — | 0580-boot.js |
| startEngine | 35672 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
