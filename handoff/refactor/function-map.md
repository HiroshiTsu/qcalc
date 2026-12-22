# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,718、ページの関数の一番上の関数 1,601、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22895 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30703 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29732 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24281 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5230 | 253 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22639 | 251 | 3D plot | 0310-3d-plot-3.js |
| simpleTool | 27590 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25709 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34212 | 205 | settings | 0520-settings.js |
| openPlot | 13527 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16445 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24926 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21725 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32461 | 193 | tools | 0480-tools-1.js |
| openWhole | 8965 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19039 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31441 | 179 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20718 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19805 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16668 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21517 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29332 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11294 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 26018 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32215 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17233 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16190 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15944 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14229 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21191 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11456 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1680 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2671 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27824 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1554 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10717 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1687 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2177 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2412 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26191 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8099 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2636 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26319 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29605 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1684 | 46 | 2 | keepLine, releaseKept |
| histSel | 1662 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1689 | 7 | 2 | liveCell, liveCellOff |
| page | 1971 | 7 | 2 | setPage, settingsChanged |
| sugData | 12370 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36346 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1662 | 4 | 2 | closeNews, showNews |
| memory | 1664 | 4 | 2 | memAdd, memOp |
| fromBand | 1690 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 537 | 3 | 2 | ansAgain, ansBack |
| committing | 5207 | 3 | 2 | commit, commitWork |
| stopping | 5207 | 3 | 2 | commit, commitWork |
| skinTip | 36411 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1662 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1689 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1760 | 2 | 2 | autoFold, foldKeys |
| refitT | 753 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 834 | 1 | 2 | openSettings, saveSettings |
| livePending | 1688 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5207 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11829 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12370 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35033 | 1 | 2 | clearHistImport, importHistory |
| S | 802 | 80 | 1 | openSettings |
| NF | 873 | 45 | 1 | applyNumFmt |
| commaMode | 873 | 35 | 1 | applyNumFmt |
| engineReady | 3236 | 11 | 1 | startEngine |
| ansNos | 1571 | 8 | 1 | setAnsNos |
| PRO | 1121 | 6 | 1 | proChanged |
| keysFolded | 2221 | 6 | 1 | foldKeys |
| dualKeys | 2177 | 5 | 1 | applyDualKeys |
| histTouching | 1703 | 4 | 1 | histTouchEnd |
| rpnKeys | 2130 | 4 | 1 | buildKeypad |
| digitsSeen | 27034 | 4 | 1 | digitsMark |
| histReveal | 1693 | 3 | 1 | revealHistLine |
| pinch | 1820 | 3 | 1 | bindPinch |
| engineName | 34546 | 3 | 1 | startEngine |
| toastTimer | 345 | 2 | 1 | toast |
| ansFromPage | 547 | 2 | 1 | setAnsFromPage |
| liveRes | 1688 | 2 | 1 | showPreview |
| progEl | 2349 | 2 | 1 | progBand |
| previewTimer | 3236 | 2 | 1 | exprChanged |
| busyTimer | 5207 | 2 | 1 | commitWork |
| flashTimer | 5504 | 2 | 1 | flashRecorded |
| heldTimer | 360 | 1 | 1 | heldNote |
| fitScales | 753 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 330 | 1 | — | 0020-helpers.js |
| trf | 333 | 1 | — | 0020-helpers.js |
| debounce | 338 | 1 | — | 0020-helpers.js |
| vibrate | 339 | 1 | — | 0020-helpers.js |
| own | 343 | 1 | — | 0020-helpers.js |
| toast | 348 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 361 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 366 | 4 | — | 0020-helpers.js |
| copyText | 372 | 4 | — | 0020-helpers.js |
| openUrl | 376 | 4 | — | 0020-helpers.js |
| manualLang | 390 | 1 | — | 0020-helpers.js |
| manualUrl | 391 | 1 | — | 0020-helpers.js |
| manualPdf | 392 | 1 | — | 0020-helpers.js |
| loadManual | 393 | 11 | — | 0020-helpers.js |
| openManualWeb | 405 | 4 | — | 0020-helpers.js |
| openManual | 410 | 13 | — | 0020-helpers.js |
| renderManual | 423 | 32 | — | 0020-helpers.js |
| manualGo | 455 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 553 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 731 | 1 | — | 0040-settings.js |
| clampText | 732 | 1 | — | 0040-settings.js |
| textFactor | 733 | 1 | — | 0040-settings.js |
| textScale | 734 | 1 | — | 0040-settings.js |
| histScale | 735 | 1 | — | 0040-settings.js |
| wrapMode | 743 | 1 | — | 0040-settings.js |
| wrapChars | 744 | 1 | — | 0040-settings.js |
| applyWrap | 745 | 5 | — | 0040-settings.js |
| applyTextSize | 754 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 770 | 5 | refitT | 0040-settings.js |
| setTextFactor | 777 | 8 | — | 0040-settings.js |
| saveSettings | 835 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 855 | 4 | — | 0050-number-format.js |
| localeFormat | 862 | 11 | — | 0050-number-format.js |
| groupLike | 880 | 14 | — | 0050-number-format.js |
| applyNumFmt | 895 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 925 | 13 | — | 0050-number-format.js |
| isDigit | 938 | 1 | — | 0050-number-format.js |
| ungroupDots | 944 | 4 | — | 0050-number-format.js |
| toInternal | 948 | 10 | — | 0050-number-format.js |
| basedPoint | 959 | 1 | — | 0050-number-format.js |
| toDisplay | 961 | 8 | — | 0050-number-format.js |
| mathSource | 985 | 13 | — | 0050-number-format.js |
| commaMath | 999 | 17 | — | 0050-number-format.js |
| decSign | 1017 | 1 | — | 0050-number-format.js |
| digitSpaces | 1029 | 22 | — | 0050-number-format.js |
| groupedRun | 1054 | 11 | — | 0050-number-format.js |
| inverseProblem | 1068 | 7 | — | 0050-number-format.js |
| formatProblem | 1076 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1122 | 8 | — | 0060-pro.js |
| proOffered | 1130 | 1 | — | 0060-pro.js |
| hasPro | 1131 | 1 | — | 0060-pro.js |
| proGate | 1202 | 6 | — | 0060-pro.js |
| maxPrecision | 1208 | 1 | — | 0060-pro.js |
| try3dLeft | 1218 | 4 | — | 0060-pro.js |
| can3d | 1222 | 1 | — | 0060-pro.js |
| may3d | 1224 | 1 | — | 0060-pro.js |
| open3dOk | 1226 | 6 | — | 0060-pro.js |
| startTry3d | 1232 | 6 | — | 0060-pro.js |
| endTry3d | 1239 | 7 | — | 0060-pro.js |
| showTry3d | 1246 | 1 | — | 0060-pro.js |
| trycadLeft | 1251 | 1 | — | 0060-pro.js |
| trycadMark | 1255 | 1 | — | 0060-pro.js |
| trycadWasOn | 1256 | 1 | — | 0060-pro.js |
| cadOk | 1257 | 12 | — | 0060-pro.js |
| endTrycad | 1269 | 6 | — | 0060-pro.js |
| left3d | 1277 | 6 | — | 0060-pro.js |
| reviewApi | 1307 | 4 | — | 0060-pro.js |
| reviewRec | 1311 | 1 | — | 0060-pro.js |
| installTime | 1319 | 6 | — | 0060-pro.js |
| reviewWhy | 1326 | 22 | — | 0060-pro.js |
| reviewMoment | 1349 | 6 | — | 0060-pro.js |
| askReview | 1355 | 6 | — | 0060-pro.js |
| reviewNote | 1361 | 1 | — | 0060-pro.js |
| noteUse | 1367 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1372 | 9 | — | 0060-pro.js |
| reviewDone | 1382 | 7 | — | 0060-pro.js |
| decimalsOnly | 1396 | 1 | — | 0060-pro.js |
| optsFor | 1397 | 4 | — | 0060-pro.js |
| addNotes | 1404 | 4 | — | 0060-pro.js |
| exactBeside | 1411 | 4 | — | 0060-pro.js |
| plainerForms | 1415 | 16 | — | 0060-pro.js |
| engineOpts | 1431 | 7 | — | 0060-pro.js |
| timeLimit | 1461 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1479 | 14 | — | 0070-history.js |
| histLineCheck | 1519 | 16 | — | 0070-history.js |
| validAnsNo | 1535 | 1 | — | 0070-history.js |
| histNoOf | 1553 | 1 | — | 0070-history.js |
| numberLines | 1556 | 6 | histNo | 0070-history.js |
| ansSkip | 1570 | 1 | — | 0070-history.js |
| setAnsNos | 1579 | 4 | ansNos | 0070-history.js |
| ansOf | 1585 | 13 | — | 0070-history.js |
| ansFollowHistory | 1600 | 12 | — | 0070-history.js |
| ansNowIndex | 1613 | 6 | — | 0070-history.js |
| toAsk | 1634 | 1 | — | 0070-history.js |
| askUses | 1635 | 16 | — | 0070-history.js |
| saveHistoryNow | 1652 | 1 | — | 0070-history.js |
| trimHistory | 1655 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1714 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1720 | 1 | — | 0080-elements-1.js |
| histUser | 1721 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1722 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1748 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1763 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1774 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1796 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1802 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1821 | 1 | — | 0080-elements-1.js |
| pinchApply | 1824 | 9 | — | 0080-elements-1.js |
| freezeLong | 1837 | 9 | — | 0080-elements-1.js |
| thawLong | 1846 | 1 | — | 0080-elements-1.js |
| bindPinch | 1847 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1957 | 1 | — | 0080-elements-1.js |
| makeKey | 1996 | 44 | — | 0080-elements-1.js |
| bindPress | 2043 | 26 | — | 0080-elements-1.js |
| openVarPop | 2072 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2086 | 1 | — | 0080-elements-1.js |
| symPage | 2090 | 23 | — | 0080-elements-1.js |
| symFields | 2114 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2131 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2179 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2202 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2203 | 12 | — | 0080-elements-1.js |
| foldKeys | 2222 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2238 | 35 | — | 0080-elements-1.js |
| setPage | 2273 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2286 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2299 | 9 | — | 0080-elements-1.js |
| progOn | 2319 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2320 | 4 | — | 0080-elements-1.js |
| progType | 2325 | 7 | — | 0080-elements-1.js |
| progInt | 2333 | 5 | — | 0080-elements-1.js |
| progParts | 2338 | 11 | — | 0080-elements-1.js |
| progBand | 2350 | 10 | progEl | 0080-elements-1.js |
| progSave | 2360 | 1 | — | 0080-elements-1.js |
| rpnClean | 2376 | 9 | — | 0080-elements-1.js |
| rpnItem | 2386 | 8 | — | 0080-elements-1.js |
| rpnLine | 2395 | 1 | — | 0080-elements-1.js |
| rpnFill | 2397 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2404 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2411 | 1 | — | 0080-elements-1.js |
| rpnSave | 2413 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2414 | 1 | — | 0080-elements-1.js |
| rpnKey | 2418 | 7 | — | 0080-elements-1.js |
| rpnArg | 2428 | 14 | — | 0080-elements-1.js |
| rpnWork | 2445 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2455 | 1 | — | 0080-elements-1.js |
| rpnTake | 2456 | 15 | — | 0080-elements-1.js |
| rpnOp | 2471 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2496 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2507 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2518 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2524 | 7 | — | 0080-elements-1.js |
| rpnShown | 2535 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2548 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2579 | 6 | — | 0080-elements-1.js |
| progRefresh | 2586 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2591 | 37 | — | 0080-elements-1.js |
| offerUndo | 2637 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2642 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2660 | 8 | — | 0080-elements-1.js |
| tgt | 2672 | 1 | — | 0080-elements-1.js |
| targetChanged | 2673 | 1 | — | 0080-elements-1.js |
| boxSelected | 2675 | 1 | — | 0080-elements-1.js |
| insert | 2676 | 32 | — | 0080-elements-1.js |
| naturalKey | 2713 | 17 | — | 0080-elements-1.js |
| naturalMove | 2732 | 11 | — | 0080-elements-1.js |
| mlOn | 2750 | 1 | — | 0080-elements-1.js |
| mlSetup | 2761 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2790 | 1 | — | 0080-elements-1.js |
| mlFromField | 2793 | 12 | — | 0080-elements-1.js |
| mlChanged | 2806 | 12 | — | 0080-elements-1.js |
| mlWords | 2819 | 5 | — | 0080-elements-1.js |
| mlTeX | 2829 | 15 | — | 0080-elements-1.js |
| mlInsert | 2845 | 11 | — | 0080-elements-1.js |
| mlAction | 2857 | 9 | — | 0080-elements-1.js |
| action | 2866 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2956 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3074 | 14 | — | 0080-elements-1.js |
| autosize | 3088 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3110 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3117 | 15 | — | 0080-elements-1.js |
| revealX | 3132 | 15 | — | 0080-elements-1.js |
| focusExpr | 3147 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3165 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3198 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3214 | 12 | — | 0090-elements-2.js |
| normalizeField | 3226 | 7 | — | 0090-elements-2.js |
| noteField | 3243 | 9 | — | 0090-elements-2.js |
| stepField | 3252 | 13 | — | 0090-elements-2.js |
| syncTyping | 3267 | 1 | — | 0090-elements-2.js |
| exprChanged | 3268 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3289 | 1 | — | 0090-elements-2.js |
| asRead | 3290 | 1 | — | 0090-elements-2.js |
| treeProblem | 3292 | 15 | — | 0090-elements-2.js |
| isOpen | 3308 | 1 | — | 0090-elements-2.js |
| updateMathView | 3312 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3342 | 8 | — | 0090-elements-2.js |
| mathMarks | 3353 | 9 | — | 0090-elements-2.js |
| naturalSource | 3365 | 8 | — | 0090-elements-2.js |
| revealAt | 3373 | 10 | — | 0090-elements-2.js |
| revealIn | 3384 | 5 | — | 0090-elements-2.js |
| inputNotes | 3424 | 82 | — | 0090-elements-2.js |
| withNotes | 3507 | 10 | — | 0090-elements-2.js |
| previewFor | 3519 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3546 | 9 | — | 0090-elements-2.js |
| previewRefs | 3558 | 9 | — | 0090-elements-2.js |
| runPreview | 3567 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3604 | 16 | — | 0090-elements-2.js |
| shownText | 3621 | 6 | — | 0090-elements-2.js |
| displayResult | 3627 | 6 | — | 0090-elements-2.js |
| copyResultText | 3635 | 5 | — | 0090-elements-2.js |
| latexOf | 3643 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3677 | 20 | — | 0090-elements-2.js |
| ungroupText | 3699 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3705 | 4 | — | 0090-elements-2.js |
| resultText | 3709 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3720 | 40 | — | 0090-elements-2.js |
| supText | 3773 | 1 | — | 0090-elements-2.js |
| topApprox | 3775 | 13 | — | 0090-elements-2.js |
| resultLines | 3789 | 7 | — | 0090-elements-2.js |
| hasUnits | 3797 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3803 | 7 | — | 0090-elements-2.js |
| numberNodes | 3813 | 41 | — | 0090-elements-2.js |
| plainInto | 3855 | 14 | — | 0090-elements-2.js |
| groupText | 3875 | 14 | — | 0090-elements-2.js |
| mathWords | 3893 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3957 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3988 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4025 | 7 | — | 0090-elements-2.js |
| showResult | 4032 | 20 | — | 0090-elements-2.js |
| showReply | 4052 | 1 | — | 0090-elements-2.js |
| fitLines | 4055 | 27 | — | 0090-elements-2.js |
| isMathWord | 4085 | 1 | — | 0090-elements-2.js |
| mathResult | 4088 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4229 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4230 | 6 | — | 0090-elements-2.js |
| endsOpen | 4237 | 1 | — | 0090-elements-2.js |
| localMessage | 4238 | 13 | — | 0090-elements-2.js |
| sayable | 4259 | 1 | — | 0090-elements-2.js |
| POLE | 4260 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4261 | 1 | — | 0090-elements-2.js |
| typedCall | 4263 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4274 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4286 | 1 | — | 0100-giac-1.js |
| casKind | 4287 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4306 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4318 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4328 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4338 | 10 | — | 0100-giac-1.js |
| casHint | 4349 | 13 | — | 0100-giac-1.js |
| casLoad | 4365 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4369 | 9 | — | 0100-giac-1.js |
| casFailText | 4380 | 1 | — | 0100-giac-1.js |
| casPlain | 4387 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4388 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4393 | 6 | — | 0100-giac-1.js |
| casSame | 4401 | 5 | — | 0100-giac-1.js |
| casNum | 4422 | 6 | — | 0100-giac-1.js |
| casClose | 4430 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4435 | 1 | — | 0100-giac-1.js |
| listOf | 4436 | 1 | — | 0100-giac-1.js |
| casCheck | 4437 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4545 | 5 | — | 0100-giac-1.js |
| casDefinite | 4555 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4607 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4639 | 23 | — | 0100-giac-1.js |
| topSplit | 4663 | 9 | — | 0100-giac-1.js |
| casAngled | 4678 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4684 | 12 | — | 0100-giac-1.js |
| casTry | 4696 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4831 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4852 | 58 | — | 0100-giac-1.js |
| topArgs | 4911 | 10 | — | 0100-giac-1.js |
| orderNote | 4925 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4928 | 1 | — | 0100-giac-1.js |
| engineForm | 4929 | 1 | — | 0100-giac-1.js |
| engineFormOld | 4930 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4931 | 44 | — | 0100-giac-1.js |
| exactAgain | 4986 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4997 | 31 | — | 0100-giac-1.js |
| QUANTITY | 5034 | 15 | — | 0100-giac-1.js |
| quantityName | 5049 | 1 | — | 0100-giac-1.js |
| dimText | 5051 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5063 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5068 | 25 | — | 0100-giac-1.js |
| showPreview | 5101 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5113 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5114 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5115 | 36 | — | 0100-giac-1.js |
| inchHint | 5154 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5165 | 1 | — | 0100-giac-1.js |
| symbolNote | 5168 | 20 | — | 0100-giac-1.js |
| inchNote | 5188 | 11 | — | 0100-giac-1.js |
| cutMessage | 5200 | 6 | — | 0100-giac-1.js |
| commit | 5218 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5230 | 253 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5498 | 1 | — | 0100-giac-1.js |
| keptStale | 5499 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5501 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5505 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5512 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5556 | 19 | — | 0100-giac-1.js |
| releaseKept | 5577 | 31 | kept | 0100-giac-1.js |
| keptCut | 5614 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5662 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5686 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5696 | 16 | — | 0100-giac-1.js |
| definitionMade | 5712 | 30 | — | 0100-giac-1.js |
| setInput | 5742 | 8 | — | 0100-giac-1.js |
| hasAns | 5756 | 1 | — | 0110-giac-2.js |
| ansResolved | 5757 | 13 | — | 0110-giac-2.js |
| ansAgain | 5775 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5799 | 7 | — | 0110-giac-2.js |
| announce | 5831 | 7 | — | 0110-giac-2.js |
| formBoxes | 5864 | 1 | — | 0110-giac-2.js |
| cfRow | 5866 | 1 | — | 0110-giac-2.js |
| cfCol | 5867 | 1 | — | 0110-giac-2.js |
| cfOp | 5868 | 1 | — | 0110-giac-2.js |
| cfBig | 5869 | 1 | — | 0110-giac-2.js |
| cfT | 5870 | 1 | — | 0110-giac-2.js |
| cfLbl | 5871 | 1 | — | 0110-giac-2.js |
| textWidth | 5971 | 1 | — | 0110-giac-2.js |
| cfTeX | 5973 | 1 | — | 0110-giac-2.js |
| renderTeX | 5974 | 4 | — | 0110-giac-2.js |
| scanBox | 5982 | 11 | — | 0110-giac-2.js |
| boxText | 5994 | 5 | — | 0110-giac-2.js |
| isName | 5999 | 1 | — | 0110-giac-2.js |
| asUnknown | 6002 | 5 | — | 0110-giac-2.js |
| formUnknown | 6010 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6012 | 9 | — | 0110-giac-2.js |
| formVar | 6022 | 5 | — | 0110-giac-2.js |
| formValue | 6027 | 10 | — | 0110-giac-2.js |
| eqNames | 6038 | 4 | — | 0110-giac-2.js |
| countEq | 6042 | 1 | — | 0110-giac-2.js |
| formProblems | 6044 | 36 | — | 0110-giac-2.js |
| formMissing | 6081 | 9 | — | 0110-giac-2.js |
| openForm | 6091 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6214 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6276 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6300 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6350 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6354 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6389 | 7 | — | 0110-giac-2.js |
| showCellPos | 6396 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6401 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6429 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6439 | 1 | — | 0110-giac-2.js |
| buildEquations | 6440 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6474 | 2 | — | 0110-giac-2.js |
| removeEquation | 6476 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6487 | 6 | — | 0110-giac-2.js |
| eqSide | 6494 | 5 | — | 0110-giac-2.js |
| solveExpr | 6499 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6513 | 4 | — | 0110-giac-2.js |
| closeForm | 6517 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6529 | 4 | — | 0110-giac-2.js |
| focusBox | 6536 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6545 | 11 | — | 0110-giac-2.js |
| formEnter | 6559 | 17 | — | 0110-giac-2.js |
| formChanged | 6576 | 67 | — | 0110-giac-2.js |
| revealResult | 6647 | 14 | — | 0110-giac-2.js |
| formInsert | 6662 | 17 | — | 0110-giac-2.js |
| formCalculate | 6679 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6712 | 8 | — | 0110-giac-2.js |
| formRestore | 6720 | 8 | — | 0110-giac-2.js |
| formRemember | 6729 | 19 | — | 0110-giac-2.js |
| keepDraft | 6751 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6756 | 5 | — | 0110-giac-2.js |
| formStep | 6762 | 14 | — | 0110-giac-2.js |
| formClear | 6776 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6787 | 23 | — | 0110-giac-2.js |
| matrixCells | 6811 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6821 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6834 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6851 | 11 | — | 0110-giac-2.js |
| pasteValue | 6864 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6872 | 10 | — | 0110-giac-2.js |
| pastedValues | 6883 | 12 | — | 0110-giac-2.js |
| pasteText | 6897 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6903 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6970 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6979 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7008 | 27 | — | 0110-giac-2.js |
| parseBlock | 7035 | 17 | — | 0110-giac-2.js |
| formPaste | 7052 | 42 | — | 0110-giac-2.js |
| splitTop | 7096 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7107 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7150 | 8 | — | 0110-giac-2.js |
| hasX | 7164 | 1 | — | 0110-giac-2.js |
| r6 | 7165 | 1 | — | 0110-giac-2.js |
| eqVars | 7166 | 4 | — | 0110-giac-2.js |
| formGraphable | 7170 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7190 | 11 | — | 0110-giac-2.js |
| around | 7201 | 1 | — | 0110-giac-2.js |
| pairText | 7202 | 1 | — | 0110-giac-2.js |
| formGraph | 7203 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7287 | 11 | — | 0120-giac-3.js |
| plotSystem | 7299 | 15 | — | 0120-giac-3.js |
| matrixRows | 7325 | 15 | — | 0120-giac-3.js |
| graphRoute | 7340 | 32 | — | 0120-giac-3.js |
| graphOf | 7372 | 23 | — | 0120-giac-3.js |
| graphLabel | 7396 | 2 | — | 0120-giac-3.js |
| plottable | 7403 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7412 | 1 | — | 0120-giac-3.js |
| beforeClose | 7414 | 4 | — | 0120-giac-3.js |
| selectBox | 7420 | 17 | — | 0120-giac-3.js |
| firstPart | 7439 | 5 | — | 0120-giac-3.js |
| referenceParts | 7457 | 1 | — | 0120-giac-3.js |
| referenceText | 7458 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7459 | 1 | — | 0120-giac-3.js |
| lineRefs | 7461 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7462 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7484 | 16 | — | 0120-giac-3.js |
| rowValue | 7530 | 7 | — | 0120-giac-3.js |
| insertText | 7540 | 7 | — | 0120-giac-3.js |
| wrapValue | 7547 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7561 | 7 | — | 0120-giac-3.js |
| roundHowText | 7569 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7575 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7600 | 4 | — | 0120-giac-3.js |
| halfUlp | 7605 | 6 | — | 0120-giac-3.js |
| keptValue | 7618 | 7 | — | 0120-giac-3.js |
| applyUnc | 7627 | 10 | — | 0120-giac-3.js |
| settlePM | 7641 | 1 | — | 0120-giac-3.js |
| settleUnc | 7646 | 21 | — | 0120-giac-3.js |
| pmRight | 7685 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7686 | 1 | — | 0120-giac-3.js |
| lossKind | 7687 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7702 | 1 | — | 0120-giac-3.js |
| lossFound | 7705 | 17 | — | 0120-giac-3.js |
| settleLoss | 7724 | 31 | — | 0120-giac-3.js |
| lossPreview | 7757 | 6 | — | 0120-giac-3.js |
| decParts | 7765 | 6 | — | 0120-giac-3.js |
| sigDigits | 7772 | 1 | — | 0120-giac-3.js |
| roundSig | 7774 | 12 | — | 0120-giac-3.js |
| decAgree | 7787 | 7 | — | 0120-giac-3.js |
| curPrecision | 7795 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7799 | 1 | — | 0120-giac-3.js |
| ansBack | 7815 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7833 | 1 | — | 0120-giac-3.js |
| bigGet | 7839 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7842 | 1 | — | 0120-giac-3.js |
| bigTried | 7843 | 1 | — | 0120-giac-3.js |
| hpGet | 7844 | 1 | — | 0120-giac-3.js |
| selUnc | 7848 | 5 | — | 0120-giac-3.js |
| lineUsable | 7854 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7856 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7860 | 5 | — | 0120-giac-3.js |
| refApprox | 7866 | 12 | — | 0120-giac-3.js |
| refineRefs | 7882 | 31 | — | 0120-giac-3.js |
| askExact | 7919 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7926 | 10 | — | 0120-giac-3.js |
| knowSure | 7938 | 17 | — | 0120-giac-3.js |
| sureRefs | 7956 | 1 | — | 0120-giac-3.js |
| lineAgain | 7962 | 1 | — | 0120-giac-3.js |
| bigExact | 7963 | 29 | — | 0120-giac-3.js |
| endsWithValue | 8005 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8017 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8023 | 4 | — | 0120-giac-3.js |
| insertResult | 8028 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8066 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8075 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8077 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8083 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8084 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8092 | 1 | — | 0120-giac-3.js |
| renderHistory | 8100 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8139 | 4 | — | 0120-giac-3.js |
| drawOlder | 8143 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8158 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8162 | 12 | — | 0120-giac-3.js |
| historyItem | 8175 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8238 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8264 | 16 | — | 0120-giac-3.js |
| oneItems | 8286 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8287 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8288 | 11 | — | 0120-giac-3.js |
| oneLines | 8299 | 14 | — | 0120-giac-3.js |
| edgeFade | 8315 | 6 | — | 0120-giac-3.js |
| fadeSel | 8325 | 1 | — | 0120-giac-3.js |
| fadesIn | 8326 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8339 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8348 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8374 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8425 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8426 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8434 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8468 | 92 | — | 0120-giac-3.js |
| functionOfX | 8563 | 8 | — | 0120-giac-3.js |
| outerParens | 8572 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8591 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8650 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8660 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8670 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8683 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8687 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8699 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8712 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8715 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8735 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8741 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8742 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8749 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8778 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8779 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8783 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8803 | 106 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8918 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8965 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9154 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9219 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9251 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9272 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10384 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10396 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10419 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10422 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10426 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10443 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10447 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10448 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10460 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10471 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10533 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10572 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10701 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10743 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10750 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10751 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10764 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10765 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10766 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10772 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10798 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10806 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10872 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10914 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10923 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10932 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10941 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10951 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10965 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10981 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10986 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10998 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10999 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11001 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11004 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11011 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 11023 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11024 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11026 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 11035 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 11050 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11061 | 1 | — | 0150-a-line-of-the.js |
| withAns | 11062 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 11079 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11095 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11110 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11124 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11125 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11127 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11174 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11192 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11200 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11221 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11222 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11233 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11246 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11280 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11294 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11448 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11457 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11475 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11484 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11505 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11511 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11532 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11538 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11548 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11563 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11595 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11600 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11639 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11668 | 17 | — | 0150-a-line-of-the.js |
| panel | 11687 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11732 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11801 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11809 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11830 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11835 | 14 | — | 0160-examples.js |
| runStarter | 11849 | 6 | nextOpts | 0160-examples.js |
| useExample | 11999 | 5 | — | 0160-examples.js |
| openExamples | 12004 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12038 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12073 | 7 | — | 0170-catalogs.js |
| catName | 12117 | 1 | — | 0170-catalogs.js |
| openCatalog | 12236 | 73 | — | 0170-catalogs.js |
| catalogRow | 12309 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12343 | 11 | — | 0170-catalogs.js |
| useItem | 12354 | 5 | — | 0170-catalogs.js |
| unitText | 12396 | 5 | — | 0170-catalogs.js |
| loadSugData | 12401 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12408 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12436 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12452 | 15 | — | 0170-catalogs.js |
| unitsIn | 12469 | 14 | — | 0170-catalogs.js |
| unitNote | 12483 | 1 | — | 0170-catalogs.js |
| conversionChips | 12499 | 13 | — | 0170-catalogs.js |
| nameChips | 12514 | 40 | — | 0170-catalogs.js |
| unitCategory | 12555 | 4 | — | 0170-catalogs.js |
| showSuggest | 12559 | 11 | — | 0170-catalogs.js |
| applySuggest | 12571 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12592 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12634 | 62 | — | 0170-catalogs.js |
| argContext | 12701 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12719 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12755 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12783 | 1 | — | 0180-plot.js |
| topParts | 12785 | 12 | — | 0180-plot.js |
| topEquals | 12798 | 9 | — | 0180-plot.js |
| lineItems | 12810 | 28 | — | 0180-plot.js |
| equal2dKey | 12842 | 1 | — | 0180-plot.js |
| equal2dFor | 12843 | 9 | — | 0180-plot.js |
| plotItems | 12852 | 7 | — | 0180-plot.js |
| itemDefines | 12862 | 1 | — | 0180-plot.js |
| boxKind | 12876 | 1 | — | 0180-plot.js |
| tRange | 12878 | 1 | — | 0180-plot.js |
| sampleCurve | 12880 | 27 | — | 0180-plot.js |
| marchCells | 12909 | 48 | — | 0180-plot.js |
| gridAxis | 12957 | 1 | — | 0180-plot.js |
| computeImplicit | 12959 | 50 | — | 0180-plot.js |
| implicitWindow | 13010 | 8 | — | 0180-plot.js |
| shownExpr | 13021 | 1 | — | 0180-plot.js |
| setItems | 13022 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13063 | 1 | — | 0190-sliders.js |
| sliderLetters | 13065 | 13 | — | 0190-sliders.js |
| withSliders | 13079 | 4 | — | 0190-sliders.js |
| sliderOf | 13086 | 9 | — | 0190-sliders.js |
| sliderSet | 13095 | 5 | — | 0190-sliders.js |
| sliderValues | 13100 | 5 | — | 0190-sliders.js |
| sliderShown | 13105 | 1 | — | 0190-sliders.js |
| sliderBox | 13108 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13234 | 22 | — | 0190-sliders.js |
| sliderGif | 13258 | 39 | — | 0190-sliders.js |
| frameWithBand | 13298 | 12 | — | 0190-sliders.js |
| closedCurve | 13312 | 6 | — | 0190-sliders.js |
| selfCrossings | 13324 | 35 | — | 0190-sliders.js |
| crossesItself | 13359 | 38 | — | 0190-sliders.js |
| overlapShare | 13400 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13436 | 1 | — | 0190-sliders.js |
| curveValue | 13437 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13453 | 23 | — | 0190-sliders.js |
| computeCurves | 13476 | 12 | — | 0190-sliders.js |
| curvesBox | 13489 | 8 | — | 0190-sliders.js |
| drawCurves | 13497 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13517 | 10 | — | 0190-sliders.js |
| openPlot | 13527 | 204 | — | 0190-sliders.js |
| openPlotWith | 13739 | 30 | — | 0190-sliders.js |
| askEngine | 13775 | 4 | — | 0190-sliders.js |
| numValue | 13783 | 5 | — | 0190-sliders.js |
| exactText | 13789 | 4 | — | 0190-sliders.js |
| withoutC | 13796 | 8 | — | 0190-sliders.js |
| applyPending | 13805 | 45 | — | 0190-sliders.js |
| compute | 13850 | 98 | — | 0190-sliders.js |
| autoView | 13948 | 50 | — | 0190-sliders.js |
| ctlRoom | 13999 | 4 | — | 0190-sliders.js |
| withoutRoom | 14004 | 5 | — | 0190-sliders.js |
| gifRoom | 14010 | 5 | — | 0190-sliders.js |
| niceStep | 14015 | 6 | — | 0190-sliders.js |
| engineNum | 14022 | 3 | — | 0190-sliders.js |
| fmt | 14026 | 7 | — | 0190-sliders.js |
| gridValues | 14035 | 8 | — | 0190-sliders.js |
| viewOk | 14044 | 4 | — | 0190-sliders.js |
| draw | 14048 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14159 | 27 | — | 0190-sliders.js |
| shortValue | 14188 | 10 | — | 0190-sliders.js |
| zoom | 14198 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14229 | 134 | — | 0190-sliders.js |
| showPoint | 14363 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14389 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14437 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14438 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14443 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14459 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14463 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14464 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14479 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14508 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14518 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14539 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14591 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14595 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14596 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14598 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14602 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14613 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14624 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14635 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14660 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14675 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14696 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14703 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14710 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14729 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14747 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14749 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14762 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14789 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14791 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14796 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14809 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14817 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14819 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14838 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14861 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14867 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14875 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14894 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14925 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14937 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14950 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14952 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14957 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14963 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14964 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14966 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14967 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14974 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14992 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 15019 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15087 | 62 | — | 0230-area.js |
| syncAreaBox | 15150 | 8 | — | 0230-area.js |
| setAreaOpen | 15160 | 11 | — | 0230-area.js |
| revToggled | 15173 | 11 | — | 0230-area.js |
| revFailed | 15192 | 6 | — | 0230-area.js |
| revLit | 15198 | 1 | — | 0230-area.js |
| revTo3d | 15199 | 25 | — | 0230-area.js |
| revHint | 15226 | 13 | — | 0230-area.js |
| revReady | 15241 | 7 | — | 0230-area.js |
| buildShapes | 15252 | 27 | — | 0230-area.js |
| buildShapes2d | 15279 | 1 | — | 0230-area.js |
| drawShape2d | 15282 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15293 | 23 | — | 0230-area.js |
| areaG | 15316 | 1 | — | 0230-area.js |
| areaTyped | 15320 | 1 | — | 0230-area.js |
| areaPairChanged | 15321 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15393 | 16 | — | 0230-area.js |
| findCrossings | 15413 | 34 | — | 0230-area.js |
| crossingsOver | 15450 | 12 | — | 0230-area.js |
| niceNumber | 15464 | 14 | — | 0230-area.js |
| short | 15478 | 1 | — | 0230-area.js |
| numberPart | 15480 | 4 | — | 0230-area.js |
| splitRoots | 15485 | 8 | — | 0230-area.js |
| computeArea | 15496 | 11 | — | 0230-area.js |
| areaKey | 15508 | 4 | — | 0230-area.js |
| showAreaMode | 15512 | 7 | — | 0230-area.js |
| setAreaMode | 15519 | 11 | — | 0230-area.js |
| revealArea | 15531 | 9 | — | 0230-area.js |
| computeAreaOnly | 15541 | 75 | — | 0230-area.js |
| seriesY | 15618 | 11 | — | 0230-area.js |
| drawArea | 15629 | 88 | — | 0230-area.js |
| fmtK | 15718 | 5 | — | 0230-area.js |
| revState | 15724 | 4 | — | 0230-area.js |
| revUndoable | 15728 | 12 | — | 0230-area.js |
| revRestore | 15740 | 7 | — | 0230-area.js |
| revOpen | 15748 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15767 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15768 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15770 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15775 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15787 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15790 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15804 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15838 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15845 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15853 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15873 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15883 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15887 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15942 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15944 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16082 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16109 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16190 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16334 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16366 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16379 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16395 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16396 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16398 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16410 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16423 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16430 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16434 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16445 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16651 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16668 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16834 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16852 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16855 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16879 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16899 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16906 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16931 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16944 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17010 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17124 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17159 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17172 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17202 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17224 | 1 | — | 0260-volume.js |
| shapeTo3d | 17226 | 7 | — | 0260-volume.js |
| buildVolume3d | 17233 | 143 | — | 0260-volume.js |
| volumeAuto | 17378 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17390 | 6 | — | 0260-volume.js |
| drawSphere | 17398 | 25 | — | 0260-volume.js |
| clearVolume | 17424 | 8 | — | 0260-volume.js |
| setVolumeShade | 17434 | 15 | — | 0260-volume.js |
| solidNow | 17457 | 7 | — | 0260-volume.js |
| showSolidValues | 17464 | 17 | — | 0260-volume.js |
| solidRefresh | 17482 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17487 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17494 | 30 | — | 0260-volume.js |
| volumeSetup | 17525 | 10 | — | 0260-volume.js |
| realRegion | 17545 | 10 | — | 0260-volume.js |
| findRealRegion | 17555 | 58 | — | 0260-volume.js |
| signChanges | 17614 | 9 | — | 0260-volume.js |
| polar | 17623 | 1 | — | 0260-volume.js |
| regionExpr | 17626 | 6 | — | 0260-volume.js |
| regionNumeric | 17634 | 10 | — | 0260-volume.js |
| regionDigits | 17645 | 1 | — | 0260-volume.js |
| regionExact | 17651 | 1 | — | 0260-volume.js |
| regionIntegral | 17654 | 9 | — | 0260-volume.js |
| aboutValue | 17664 | 1 | — | 0260-volume.js |
| computeVolume | 17667 | 32 | — | 0260-volume.js |
| encOffer | 17702 | 9 | — | 0260-volume.js |
| computeSurface | 17713 | 64 | — | 0260-volume.js |
| encD | 17800 | 1 | — | 0260-volume.js |
| encGrid | 17802 | 5 | — | 0260-volume.js |
| encParts | 17808 | 22 | — | 0260-volume.js |
| encEdge | 17832 | 14 | — | 0260-volume.js |
| nearSimples | 17847 | 12 | — | 0260-volume.js |
| nearSimple | 17859 | 1 | — | 0260-volume.js |
| shiftSq | 17861 | 1 | — | 0260-volume.js |
| encValues | 17863 | 1 | — | 0260-volume.js |
| encRound | 17865 | 39 | — | 0260-volume.js |
| encRect | 17906 | 33 | — | 0260-volume.js |
| encSum | 17941 | 28 | — | 0260-volume.js |
| encNumeric | 17971 | 6 | — | 0260-volume.js |
| encText | 17978 | 12 | — | 0260-volume.js |
| encExpr | 17992 | 13 | — | 0260-volume.js |
| encIntegral | 18007 | 20 | — | 0260-volume.js |
| encRegion | 18030 | 34 | — | 0260-volume.js |
| computeEnclosed | 18065 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18155 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18156 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18169 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18181 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18202 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18204 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18303 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18375 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18392 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18392 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18394 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18401 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18416 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18424 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18430 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18464 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18474 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18486 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18570 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18576 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18585 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18658 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18660 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18669 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18694 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18725 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18791 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18811 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18824 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18835 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18836 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18842 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18892 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18893 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18899 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18923 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18932 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18963 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18970 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18973 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18980 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18998 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19002 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19026 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19033 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19038 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19039 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19223 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19236 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19286 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19294 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19310 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19344 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19362 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19363 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19370 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19376 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19388 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19393 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19408 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19427 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19448 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19498 | 10 | — | 0290-3d-plot-1.js |
| labText | 19509 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19512 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19513 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19524 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19539 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19544 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19563 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19578 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19607 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19609 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19611 | 1 | — | 0290-3d-plot-1.js |
| digits | 19613 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19623 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19627 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19634 | 29 | — | 0290-3d-plot-1.js |
| digText | 19664 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19673 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19675 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19677 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19681 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19693 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19773 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19782 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19798 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19805 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19978 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20005 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20034 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20055 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20067 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20080 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20093 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20153 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20156 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20185 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20263 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20294 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20336 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20382 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20389 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20395 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20404 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20409 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20415 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20416 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20417 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20421 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20422 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20423 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20431 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20483 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20507 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20564 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20594 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20625 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20649 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20656 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20711 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20718 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20929 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20948 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20991 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20994 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20995 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20997 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21001 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21007 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21122 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21171 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21191 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21326 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21339 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21396 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21517 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21682 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21725 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21925 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21946 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21948 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21959 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21978 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22009 | 1 | — | 0310-3d-plot-3.js |
| pp | 22011 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22014 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22021 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22031 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22038 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22076 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22116 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22124 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22131 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22161 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22163 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22170 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22187 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22201 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22276 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22391 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22461 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22490 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22543 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22568 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22627 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22639 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22891 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22895 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23678 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23691 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23712 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23743 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23963 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23964 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23966 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23975 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23976 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23978 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23981 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23982 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23988 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23999 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24000 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24013 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24046 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24060 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24080 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24103 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24127 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24148 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24163 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24183 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24209 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24219 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24242 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24255 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24281 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24811 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24817 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24819 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24838 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24896 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24900 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24906 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24914 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24926 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25129 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25132 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25135 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25136 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25137 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25163 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25170 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25182 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25191 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25211 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25234 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25240 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25244 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25263 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25301 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25345 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25379 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25381 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25382 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25388 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25390 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25402 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25415 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25427 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25438 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25457 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25470 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25492 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25499 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25511 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25516 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25561 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25589 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25604 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25641 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25709 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25922 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25947 | 14 | — | 0380-user-definitions.js |
| noteNames | 25962 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25978 | 26 | — | 0380-user-definitions.js |
| renameDef | 26008 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 26017 | 1 | — | 0380-user-definitions.js |
| openDefs | 26018 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26165 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26173 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26192 | 9 | — | 0390-exchange-rates.js |
| openRates | 26201 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26235 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26245 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26246 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26255 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26266 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26276 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26320 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26341 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26353 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26366 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26379 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26380 | 28 | — | 0400-history-search-selection.js |
| selKey | 26413 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26414 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26438 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26463 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26471 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26499 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26507 | 12 | — | 0400-history-search-selection.js |
| selMore | 26519 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26592 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26597 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26609 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26610 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26626 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26635 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26660 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26685 | 12 | — | 0410-memory-keys.js |
| showMemory | 26697 | 6 | — | 0410-memory-keys.js |
| memOp | 26709 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26726 | 3 | — | 0410-memory-keys.js |
| memAdd | 26729 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26779 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26796 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26806 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26812 | 5 | — | 0420-what-is-new.js |
| closeNews | 26819 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26820 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26865 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26888 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26889 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26892 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26903 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26905 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26934 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26944 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26949 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26958 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27008 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27010 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27026 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27035 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27044 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27062 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27084 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27102 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27111 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27128 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27131 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27137 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27146 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27156 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27167 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27191 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27212 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27213 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27227 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27233 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27239 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27254 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27358 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27365 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27393 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27399 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27408 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27415 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27424 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27429 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27434 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27435 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27436 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27445 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27450 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27461 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27468 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27492 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27495 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27512 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27543 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27550 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27553 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27556 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27560 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27571 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27590 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27809 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27827 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27829 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27837 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27840 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27849 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27856 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27863 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27891 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27892 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27896 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27908 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27922 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27984 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28017 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 28106 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28119 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28152 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28215 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28217 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28253 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28260 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28262 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28263 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28265 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28265 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28266 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28268 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28270 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28271 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28274 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28278 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28278 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28280 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28281 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28282 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28284 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28286 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28299 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28305 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28308 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28309 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28313 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28374 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28384 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28394 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28497 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28572 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28622 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28695 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28735 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28740 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28746 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28804 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28811 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28813 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28833 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28834 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28835 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28837 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28840 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28841 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28887 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28902 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28906 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28912 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28918 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28964 | 1 | — | 0450-conversion.js |
| fuelFrom | 28965 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28968 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28987 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28989 | 5 | — | 0460-statistics-1.js |
| statNum | 28995 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29010 | 5 | — | 0460-statistics-1.js |
| statVal | 29019 | 4 | — | 0460-statistics-1.js |
| statPlain | 29031 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29042 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29054 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29066 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29079 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29086 | 4 | — | 0460-statistics-1.js |
| statMedian | 29096 | 1 | — | 0460-statistics-1.js |
| statSum | 29100 | 5 | — | 0460-statistics-1.js |
| statOne | 29106 | 17 | — | 0460-statistics-1.js |
| allSame | 29126 | 1 | — | 0460-statistics-1.js |
| statLine | 29129 | 17 | — | 0460-statistics-1.js |
| statR2 | 29148 | 10 | — | 0460-statistics-1.js |
| statModels | 29159 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29278 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29288 | 14 | — | 0460-statistics-1.js |
| slipKey | 29330 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29332 | 155 | — | 0460-statistics-1.js |
| importDecode | 29502 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29519 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29540 | 7 | — | 0460-statistics-1.js |
| importParse | 29548 | 33 | — | 0460-statistics-1.js |
| importFailText | 29581 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29592 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29607 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29682 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29706 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29712 | 2 | — | 0460-statistics-1.js |
| noteWord | 29716 | 1 | — | 0460-statistics-1.js |
| noteUses | 29718 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29732 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30408 | 9 | — | 0460-statistics-1.js |
| DISTS | 30418 | 7 | — | 0460-statistics-1.js |
| distCheck | 30427 | 7 | — | 0460-statistics-1.js |
| distPdf | 30435 | 14 | — | 0460-statistics-1.js |
| distMoments | 30470 | 7 | — | 0470-statistics-2.js |
| distRange | 30477 | 8 | — | 0470-statistics-2.js |
| distExpr | 30491 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30508 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30551 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30579 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30595 | 8 | — | 0470-statistics-2.js |
| tickNum | 30603 | 1 | — | 0470-statistics-2.js |
| binStep | 30607 | 10 | — | 0470-statistics-2.js |
| statPoly | 30618 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30639 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30641 | 1 | — | 0470-statistics-2.js |
| statsNow | 30647 | 1 | — | 0470-statistics-2.js |
| statsWith | 30654 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30666 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30689 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30703 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31441 | 179 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31826 | 1 | — | 0480-tools-1.js |
| toolMatches | 31827 | 6 | — | 0480-tools-1.js |
| toolTexts | 31838 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31851 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31860 | 4 | — | 0480-tools-1.js |
| toolMoment | 31869 | 1 | — | 0480-tools-1.js |
| toolCopy | 31870 | 1 | — | 0480-tools-1.js |
| toolKeep | 31871 | 1 | — | 0480-tools-1.js |
| toolMemo | 31873 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31874 | 1 | — | 0480-tools-1.js |
| itApi | 31875 | 8 | — | 0480-tools-1.js |
| loadCAD | 31884 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31890 | 4 | — | 0480-tools-1.js |
| cadApi | 31894 | 12 | — | 0480-tools-1.js |
| openCAD | 31906 | 4 | — | 0480-tools-1.js |
| pickCad | 31912 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31937 | 8 | — | 0480-tools-1.js |
| cadArrived | 31945 | 26 | — | 0480-tools-1.js |
| loadAR | 31972 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31975 | 4 | — | 0480-tools-1.js |
| arApi | 31981 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31988 | 3 | — | 0480-tools-1.js |
| loadTech | 31994 | 4 | — | 0480-tools-1.js |
| jsonOf | 31998 | 1 | — | 0480-tools-1.js |
| techApi | 31999 | 23 | — | 0480-tools-1.js |
| openTech | 32022 | 3 | — | 0480-tools-1.js |
| addToolLine | 32027 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32041 | 1 | — | 0480-tools-1.js |
| itKindOf | 32046 | 15 | — | 0480-tools-1.js |
| itWork | 32061 | 4 | — | 0480-tools-1.js |
| itPreview | 32066 | 8 | — | 0480-tools-1.js |
| itCommit | 32075 | 8 | — | 0480-tools-1.js |
| updateItBand | 32086 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32102 | 3 | — | 0480-tools-1.js |
| useTool | 32105 | 11 | — | 0480-tools-1.js |
| toolRow | 32116 | 5 | — | 0480-tools-1.js |
| openTools | 32121 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32187 | 2 | — | 0480-tools-1.js |
| PV | 32190 | 23 | — | 0480-tools-1.js |
| PHYS | 32215 | 144 | — | 0480-tools-1.js |
| sigDigits | 32360 | 8 | — | 0480-tools-1.js |
| sigRound | 32370 | 13 | — | 0480-tools-1.js |
| unitShow | 32384 | 1 | — | 0480-tools-1.js |
| supNum | 32385 | 1 | — | 0480-tools-1.js |
| unitDim | 32388 | 8 | — | 0480-tools-1.js |
| physValue | 32398 | 14 | — | 0480-tools-1.js |
| physParse | 32413 | 6 | — | 0480-tools-1.js |
| physSolve | 32420 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32461 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32662 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32663 | 1 | — | 0480-tools-1.js |
| prRng | 32666 | 5 | — | 0480-tools-1.js |
| prGcd | 32671 | 1 | — | 0480-tools-1.js |
| prQ | 32672 | 1 | — | 0480-tools-1.js |
| prQtext | 32673 | 1 | — | 0480-tools-1.js |
| prPoly | 32676 | 9 | — | 0480-tools-1.js |
| prMake | 32686 | 75 | — | 0480-tools-1.js |
| prSteps | 32762 | 1 | — | 0480-tools-1.js |
| prAsk | 32763 | 6 | — | 0480-tools-1.js |
| prAnswer | 32770 | 8 | — | 0480-tools-1.js |
| prParts | 32779 | 7 | — | 0480-tools-1.js |
| prJudge | 32787 | 23 | — | 0480-tools-1.js |
| prHint | 32811 | 11 | — | 0480-tools-1.js |
| prRedo | 32822 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32823 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32824 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32828 | 2 | — | 0480-tools-1.js |
| prIsIT | 32830 | 1 | — | 0480-tools-1.js |
| prSub | 32831 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32832 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32833 | 76 | — | 0480-tools-1.js |
| prAskIT | 32909 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32935 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32947 | 18 | — | 0480-tools-1.js |
| prHintIT | 32966 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32994 | 32 | — | 0480-tools-1.js |
| itGoName | 33142 | 6 | — | 0490-tools-2.js |
| itGo | 33148 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33153 | 23 | — | 0490-tools-2.js |
| openITIndex | 33176 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33190 | 13 | — | 0490-tools-2.js |
| prPrint | 33203 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33213 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33323 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33407 | 1 | — | 0490-tools-2.js |
| cardOf | 33416 | 1 | — | 0490-tools-2.js |
| levelName | 33417 | 1 | — | 0490-tools-2.js |
| openLearn | 33418 | 30 | — | 0490-tools-2.js |
| cardGraph | 33449 | 34 | — | 0490-tools-2.js |
| cardExample | 33487 | 18 | — | 0490-tools-2.js |
| cardSection | 33505 | 1 | — | 0490-tools-2.js |
| symLearned | 33522 | 1 | — | 0490-tools-2.js |
| symDictInto | 33523 | 26 | — | 0490-tools-2.js |
| symExample | 33553 | 7 | — | 0490-tools-2.js |
| symSlider | 33561 | 25 | — | 0490-tools-2.js |
| openSymCard | 33587 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33614 | 33 | — | 0490-tools-2.js |
| openCard | 33648 | 34 | — | 0490-tools-2.js |
| autoArgs | 33683 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33693 | 27 | — | 0490-tools-2.js |
| keyWhere | 33724 | 8 | — | 0490-tools-2.js |
| howShown | 33732 | 1 | — | 0490-tools-2.js |
| howGo | 33733 | 1 | — | 0490-tools-2.js |
| howRow | 33734 | 9 | — | 0490-tools-2.js |
| cardForLine | 33744 | 24 | — | 0490-tools-2.js |
| cardKeys | 33769 | 1 | — | 0490-tools-2.js |
| cardHow | 33774 | 7 | — | 0490-tools-2.js |
| lsE | 33782 | 1 | — | 0490-tools-2.js |
| lsS | 33783 | 1 | — | 0490-tools-2.js |
| lessonFill | 33794 | 10 | — | 0490-tools-2.js |
| prHow | 33805 | 1 | — | 0490-tools-2.js |
| unitSheet | 33808 | 10 | — | 0490-tools-2.js |
| newestLine | 33821 | 1 | — | 0490-tools-2.js |
| openToolId | 33822 | 1 | — | 0490-tools-2.js |
| open3dTry | 33823 | 7 | — | 0490-tools-2.js |
| needLine | 33830 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33831 | 36 | — | 0490-tools-2.js |
| openAppCard | 33867 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33886 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33891 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33899 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33911 | 8 | — | 0500-lists.js |
| openLists | 33919 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33929 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33995 | 2 | — | 0510-result-actions.js |
| copyActs | 33997 | 1 | — | 0510-result-actions.js |
| valueSheet | 33998 | 6 | — | 0510-result-actions.js |
| resultSheet | 34012 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34025 | 7 | — | 0510-result-actions.js |
| keepResult | 34039 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34212 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34417 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34454 | 11 | — | 0520-settings.js |
| fitBar | 34471 | 8 | — | 0520-settings.js |
| fitEntry | 34489 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34505 | 10 | — | 0520-settings.js |
| precisionSheet | 34516 | 14 | — | 0520-settings.js |
| cycle | 34530 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34556 | 5 | — | 0530-about.js |
| shareApp | 34562 | 6 | — | 0530-about.js |
| sendFeedback | 34570 | 9 | — | 0530-about.js |
| openAbout | 34579 | 51 | — | 0530-about.js |
| loadLicenses | 34631 | 10 | — | 0530-about.js |
| openLicenses | 34641 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34671 | 1 | — | 0540-pro.js |
| proPrompt | 34677 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34714 | 5 | — | 0540-pro.js |
| openTerms | 34722 | 1 | — | 0540-pro.js |
| cautionLine | 34728 | 4 | — | 0540-pro.js |
| joinSentences | 34733 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34738 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34750 | 1 | — | 0540-pro.js |
| PRO_LINE | 34752 | 24 | — | 0540-pro.js |
| PRO_INFO | 34777 | 32 | — | 0540-pro.js |
| proFeatures | 34813 | 7 | — | 0540-pro.js |
| proIco | 34843 | 6 | — | 0540-pro.js |
| freeFeatures | 34850 | 6 | — | 0540-pro.js |
| openPro | 34856 | 7 | — | 0540-pro.js |
| proStrip | 34867 | 18 | — | 0540-pro.js |
| fillPro | 34885 | 78 | — | 0540-pro.js |
| buyPro | 34963 | 4 | — | 0540-pro.js |
| restorePro | 34967 | 5 | — | 0540-pro.js |
| proChanged | 34973 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34989 | 30 | — | 0550-export.js |
| plainNumber | 35024 | 4 | — | 0550-export.js |
| clearHistImport | 35036 | 4 | histImport | 0550-export.js |
| importHistory | 35040 | 6 | histImport | 0550-export.js |
| csvContext | 35061 | 6 | — | 0550-export.js |
| readContext | 35067 | 13 | — | 0550-export.js |
| mapSnapshot | 35080 | 1 | — | 0550-export.js |
| fitFormOk | 35085 | 1 | — | 0550-export.js |
| histArith | 35091 | 28 | — | 0550-export.js |
| histValueOk | 35119 | 1 | — | 0550-export.js |
| histDec | 35127 | 1 | — | 0550-export.js |
| histKindCell | 35135 | 1 | — | 0550-export.js |
| histValueCell | 35142 | 1 | — | 0550-export.js |
| histSolFits | 35145 | 9 | — | 0550-export.js |
| histValueFits | 35157 | 21 | — | 0550-export.js |
| histToolFromFile | 35182 | 15 | — | 0550-export.js |
| histKeyExpr | 35198 | 1 | — | 0550-export.js |
| histFromComma | 35200 | 7 | — | 0550-export.js |
| histFromFile | 35211 | 6 | — | 0550-export.js |
| histExprFromFile | 35220 | 4 | — | 0550-export.js |
| histMinute | 35226 | 1 | — | 0550-export.js |
| histFileSame | 35239 | 23 | — | 0550-export.js |
| histAnswerKey | 35265 | 6 | — | 0550-export.js |
| histSameLine | 35274 | 2 | — | 0550-export.js |
| renumberRead | 35280 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35295 | 6 | — | 0550-export.js |
| parseHistoryFile | 35302 | 91 | — | 0550-export.js |
| histCsvKey | 35418 | 1 | — | 0550-export.js |
| readHistoryFile | 35427 | 85 | histPinned | 0550-export.js |
| historyFileText | 35516 | 1 | — | 0550-export.js |
| exportHistory | 35519 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35550 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35555 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35563 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35573 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35579 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35588 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35606 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35636 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35659 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35666 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35701 | 7 | — | 0570-back-pause.js |
| resetKeys | 35712 | 5 | — | 0570-back-pause.js |
| resetSheet | 35717 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35742 | 12 | — | 0570-back-pause.js |
| undoReady | 35756 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35760 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35762 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35765 | 7 | — | 0570-back-pause.js |
| resetAll | 35772 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35802 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35811 | 23 | — | 0570-back-pause.js |
| defsOf | 35834 | 1 | — | 0570-back-pause.js |
| namesGone | 35836 | 10 | — | 0570-back-pause.js |
| putBackLater | 35849 | 7 | — | 0570-back-pause.js |
| lostSheet | 35858 | 10 | — | 0570-back-pause.js |
| resetUndo | 35868 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35929 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35938 | 4 | — | 0570-back-pause.js |
| plainObj | 35942 | 1 | — | 0570-back-pause.js |
| keptInner | 35944 | 1 | — | 0570-back-pause.js |
| nameOk | 35946 | 1 | — | 0570-back-pause.js |
| textOk | 35947 | 1 | — | 0570-back-pause.js |
| defVarOk | 35948 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35949 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35952 | 2 | — | 0570-back-pause.js |
| backupValue | 35955 | 56 | — | 0570-back-pause.js |
| backupCheck | 36014 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36063 | 4 | — | 0570-back-pause.js |
| utf8Size | 36088 | 10 | — | 0570-back-pause.js |
| megabytes | 36098 | 1 | — | 0570-back-pause.js |
| groupedInt | 36099 | 1 | — | 0570-back-pause.js |
| backupOver | 36101 | 35 | — | 0570-back-pause.js |
| backupData | 36137 | 24 | — | 0570-back-pause.js |
| backupExport | 36161 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36198 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36212 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36230 | 13 | — | 0570-back-pause.js |
| backupArrived | 36244 | 7 | — | 0570-back-pause.js |
| backupSheet | 36252 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36282 | 1 | — | 0570-back-pause.js |
| defineEach | 36284 | 12 | — | 0570-back-pause.js |
| backupApply | 36296 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36347 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36348 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36381 | 3 | — | 0580-boot.js |
| activeSkin | 36384 | 1 | — | 0580-boot.js |
| skinFace | 36386 | 6 | — | 0580-boot.js |
| openSettingAt | 36393 | 8 | — | 0580-boot.js |
| openThemes | 36402 | 5 | — | 0580-boot.js |
| closeSkinTip | 36412 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36413 | 21 | skinTip | 0580-boot.js |
| tellBars | 36437 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36447 | 7 | — | 0580-boot.js |
| addKeyHint | 36455 | 4 | — | 0580-boot.js |
| syncKeyHints | 36459 | 6 | — | 0580-boot.js |
| fitKeyHints | 36467 | 13 | — | 0580-boot.js |
| applyTheme | 36481 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36512 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36536 | 20 | — | 0580-boot.js |
| chooseLanguage | 36559 | 5 | — | 0580-boot.js |
| langAutoLabel | 36565 | 5 | — | 0580-boot.js |
| langAutoNote | 36570 | 1 | — | 0580-boot.js |
| setLanguage | 36571 | 25 | — | 0580-boot.js |
| boot | 36620 | 28 | — | 0580-boot.js |
| startupMark | 36653 | 8 | — | 0580-boot.js |
| startEngine | 36661 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
