# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 34,308、ページの関数の一番上の関数 1,500、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 21561 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 28829 | 695 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 27967 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 22934 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21305 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4726 | 233 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 25912 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24326 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15161 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 32050 | 198 | settings | 0520-settings.js |
| liquidPaint | 20391 | 195 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 8152 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 30484 | 189 | tools | 0480-tools-1.js |
| openProfileTool | 23553 | 186 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| surfacePaint | 19385 | 177 | 3D plot | 0300-3d-plot-2.js |
| openPlot | 12404 | 174 | sliders (1.15.0) | 0190-sliders.js |
| build3d | 17724 | 174 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15384 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| compute3d | 18481 | 161 | 3D plot | 0290-3d-plot-1.js |
| liquidMesh | 20183 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 29524 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 27572 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 24603 | 148 | user definitions | 0380-user-definitions.js |
| PHYS | 30242 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 15947 | 141 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 14908 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 14664 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13040 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 19857 | 133 | 3D plot | 0300-3d-plot-2.js |
| casTry | 4170 | 130 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10411 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1301 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2249 | 19 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26142 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1200 | 13 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 9883 | 33 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1308 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1755 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 1990 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 24777 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7320 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2214 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 24883 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 27845 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1305 | 43 | 2 | keepLine, releaseKept |
| histSel | 1281 | 12 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1310 | 7 | 2 | liveCell, liveCellOff |
| page | 1590 | 7 | 2 | setPage, settingsChanged |
| sugData | 11296 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 33936 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1281 | 4 | 2 | closeNews, showNews |
| fromBand | 1311 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 443 | 3 | 2 | ansAgain, ansBack |
| committing | 4703 | 3 | 2 | commit, commitWork |
| skinTip | 34001 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1281 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1310 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1381 | 2 | 2 | autoFold, foldKeys |
| stopping | 4703 | 2 | 2 | commit, commitWork |
| refitT | 564 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 626 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1281 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1309 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4703 | 1 | 2 | commitWork, startEngine |
| nextOpts | 10742 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11296 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11296 | 1 | 2 | keepLine, updateSuggest |
| histImport | 32828 | 1 | 2 | clearHistImport, importHistory |
| S | 596 | 79 | 1 | openSettings |
| NF | 666 | 45 | 1 | applyNumFmt |
| commaMode | 666 | 36 | 1 | applyNumFmt |
| engineReady | 2769 | 11 | 1 | startEngine |
| ansNos | 1216 | 8 | 1 | setAnsNos |
| PRO | 817 | 6 | 1 | proChanged |
| keysFolded | 1799 | 6 | 1 | foldKeys |
| dualKeys | 1755 | 5 | 1 | applyDualKeys |
| histTouching | 1324 | 4 | 1 | histTouchEnd |
| rpnKeys | 1708 | 4 | 1 | buildKeypad |
| digitsSeen | 25414 | 4 | 1 | digitsMark |
| histReveal | 1314 | 3 | 1 | revealHistLine |
| pinch | 1441 | 3 | 1 | bindPinch |
| olderJob | 7320 | 3 | 1 | renderHistory |
| engineName | 32347 | 3 | 1 | startEngine |
| toastTimer | 284 | 2 | 1 | toast |
| ansFromPage | 453 | 2 | 1 | setAnsFromPage |
| memory | 1283 | 2 | 1 | memOp |
| liveRes | 1309 | 2 | 1 | showPreview |
| progEl | 1927 | 2 | 1 | progBand |
| previewTimer | 2769 | 2 | 1 | exprChanged |
| busyTimer | 4703 | 2 | 1 | commitWork |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 269 | 1 | — | 0020-helpers.js |
| trf | 272 | 1 | — | 0020-helpers.js |
| debounce | 277 | 1 | — | 0020-helpers.js |
| vibrate | 278 | 1 | — | 0020-helpers.js |
| own | 282 | 1 | — | 0020-helpers.js |
| toast | 287 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 300 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 305 | 4 | — | 0020-helpers.js |
| copyText | 311 | 4 | — | 0020-helpers.js |
| openUrl | 315 | 4 | — | 0020-helpers.js |
| manualLang | 329 | 1 | — | 0020-helpers.js |
| manualUrl | 330 | 1 | — | 0020-helpers.js |
| manualPdf | 331 | 1 | — | 0020-helpers.js |
| loadManual | 332 | 11 | — | 0020-helpers.js |
| openManualWeb | 344 | 4 | — | 0020-helpers.js |
| openManual | 349 | 13 | — | 0020-helpers.js |
| renderManual | 362 | 32 | — | 0020-helpers.js |
| manualGo | 394 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 459 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 542 | 1 | — | 0040-settings.js |
| clampText | 543 | 1 | — | 0040-settings.js |
| textFactor | 544 | 1 | — | 0040-settings.js |
| textScale | 545 | 1 | — | 0040-settings.js |
| histScale | 546 | 1 | — | 0040-settings.js |
| wrapMode | 554 | 1 | — | 0040-settings.js |
| wrapChars | 555 | 1 | — | 0040-settings.js |
| applyWrap | 556 | 5 | — | 0040-settings.js |
| applyTextSize | 565 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 581 | 5 | refitT | 0040-settings.js |
| setTextFactor | 588 | 8 | — | 0040-settings.js |
| saveSettings | 627 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 648 | 4 | — | 0050-number-format.js |
| localeFormat | 655 | 11 | — | 0050-number-format.js |
| groupLike | 673 | 14 | — | 0050-number-format.js |
| applyNumFmt | 688 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 707 | 13 | — | 0050-number-format.js |
| isDigit | 720 | 1 | — | 0050-number-format.js |
| ungroupDots | 726 | 4 | — | 0050-number-format.js |
| toInternal | 730 | 10 | — | 0050-number-format.js |
| toDisplay | 741 | 8 | — | 0050-number-format.js |
| mathSource | 752 | 13 | — | 0050-number-format.js |
| commaMath | 766 | 17 | — | 0050-number-format.js |
| decSign | 784 | 1 | — | 0050-number-format.js |
| formatProblem | 786 | 19 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 818 | 8 | — | 0060-pro.js |
| proOffered | 826 | 1 | — | 0060-pro.js |
| hasPro | 827 | 1 | — | 0060-pro.js |
| proGate | 898 | 6 | — | 0060-pro.js |
| maxPrecision | 904 | 1 | — | 0060-pro.js |
| try3dLeft | 914 | 4 | — | 0060-pro.js |
| can3d | 918 | 1 | — | 0060-pro.js |
| TRY3D_LINE | 920 | 1 | — | 0060-pro.js |
| may3d | 922 | 1 | — | 0060-pro.js |
| open3dOk | 924 | 6 | — | 0060-pro.js |
| startTry3d | 930 | 6 | — | 0060-pro.js |
| endTry3d | 937 | 7 | — | 0060-pro.js |
| showTry3d | 944 | 1 | — | 0060-pro.js |
| trycadLeft | 949 | 1 | — | 0060-pro.js |
| trycadMark | 953 | 1 | — | 0060-pro.js |
| trycadWasOn | 954 | 1 | — | 0060-pro.js |
| cadOk | 955 | 12 | — | 0060-pro.js |
| endTrycad | 967 | 6 | — | 0060-pro.js |
| left3d | 975 | 6 | — | 0060-pro.js |
| reviewApi | 1005 | 4 | — | 0060-pro.js |
| reviewRec | 1009 | 1 | — | 0060-pro.js |
| installTime | 1017 | 6 | — | 0060-pro.js |
| reviewWhy | 1024 | 17 | — | 0060-pro.js |
| reviewMoment | 1042 | 6 | — | 0060-pro.js |
| askReview | 1048 | 6 | — | 0060-pro.js |
| reviewNote | 1054 | 1 | — | 0060-pro.js |
| noteUse | 1060 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1065 | 8 | — | 0060-pro.js |
| reviewDone | 1074 | 7 | — | 0060-pro.js |
| decimalsOnly | 1088 | 1 | — | 0060-pro.js |
| optsFor | 1089 | 4 | — | 0060-pro.js |
| addNotes | 1096 | 4 | — | 0060-pro.js |
| exactBeside | 1103 | 4 | — | 0060-pro.js |
| plainerForms | 1107 | 16 | — | 0060-pro.js |
| engineOpts | 1123 | 7 | — | 0060-pro.js |
| timeLimit | 1133 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1153 | 14 | — | 0070-history.js |
| histLineCheck | 1188 | 1 | — | 0070-history.js |
| numberLines | 1201 | 6 | histNo | 0070-history.js |
| ansSkip | 1215 | 1 | — | 0070-history.js |
| setAnsNos | 1224 | 4 | ansNos | 0070-history.js |
| ansOf | 1230 | 13 | — | 0070-history.js |
| ansFollowHistory | 1245 | 12 | — | 0070-history.js |
| ansNowIndex | 1258 | 6 | — | 0070-history.js |
| saveHistoryNow | 1271 | 1 | — | 0070-history.js |
| trimHistory | 1274 | 6 | — | 0070-history.js |
| clip | 1286 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1335 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1341 | 1 | — | 0080-elements-1.js |
| histUser | 1342 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1343 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1369 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1384 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1395 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1417 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1423 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1442 | 1 | — | 0080-elements-1.js |
| pinchApply | 1445 | 9 | — | 0080-elements-1.js |
| freezeLong | 1458 | 9 | — | 0080-elements-1.js |
| thawLong | 1467 | 1 | — | 0080-elements-1.js |
| bindPinch | 1468 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1576 | 1 | — | 0080-elements-1.js |
| makeKey | 1615 | 43 | — | 0080-elements-1.js |
| bindPress | 1661 | 26 | — | 0080-elements-1.js |
| openVarPop | 1690 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1704 | 1 | — | 0080-elements-1.js |
| buildKeypad | 1709 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 1757 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 1780 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 1781 | 12 | — | 0080-elements-1.js |
| foldKeys | 1800 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 1816 | 35 | — | 0080-elements-1.js |
| setPage | 1851 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 1864 | 13 | — | 0080-elements-1.js |
| updateToolbar | 1877 | 9 | — | 0080-elements-1.js |
| progOn | 1897 | 1 | — | 0080-elements-1.js |
| progDigitOk | 1898 | 4 | — | 0080-elements-1.js |
| progType | 1903 | 7 | — | 0080-elements-1.js |
| progInt | 1911 | 5 | — | 0080-elements-1.js |
| progParts | 1916 | 11 | — | 0080-elements-1.js |
| progBand | 1928 | 10 | progEl | 0080-elements-1.js |
| progSave | 1938 | 1 | — | 0080-elements-1.js |
| rpnClean | 1954 | 9 | — | 0080-elements-1.js |
| rpnItem | 1964 | 8 | — | 0080-elements-1.js |
| rpnLine | 1973 | 1 | — | 0080-elements-1.js |
| rpnFill | 1975 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 1982 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 1989 | 1 | — | 0080-elements-1.js |
| rpnSave | 1991 | 1 | — | 0080-elements-1.js |
| rpnSnap | 1992 | 1 | — | 0080-elements-1.js |
| rpnKey | 1996 | 7 | — | 0080-elements-1.js |
| rpnArg | 2006 | 14 | — | 0080-elements-1.js |
| rpnWork | 2023 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2033 | 1 | — | 0080-elements-1.js |
| rpnTake | 2034 | 15 | — | 0080-elements-1.js |
| rpnOp | 2049 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2074 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2085 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2096 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2102 | 7 | — | 0080-elements-1.js |
| rpnShown | 2113 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2126 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2157 | 6 | — | 0080-elements-1.js |
| progRefresh | 2164 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2169 | 37 | progSeq | 0080-elements-1.js |
| offerUndo | 2215 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2220 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2238 | 8 | — | 0080-elements-1.js |
| tgt | 2250 | 1 | — | 0080-elements-1.js |
| targetChanged | 2251 | 1 | — | 0080-elements-1.js |
| boxSelected | 2253 | 1 | — | 0080-elements-1.js |
| insert | 2254 | 32 | — | 0080-elements-1.js |
| naturalKey | 2291 | 17 | — | 0080-elements-1.js |
| naturalMove | 2310 | 11 | — | 0080-elements-1.js |
| mlOn | 2328 | 1 | — | 0080-elements-1.js |
| mlLoad | 2329 | 10 | — | 0080-elements-1.js |
| mlSetup | 2340 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2369 | 1 | — | 0080-elements-1.js |
| mlFromField | 2372 | 12 | — | 0080-elements-1.js |
| mlChanged | 2385 | 12 | — | 0080-elements-1.js |
| mlTidy | 2400 | 5 | — | 0080-elements-1.js |
| mlWords | 2406 | 5 | — | 0080-elements-1.js |
| mlTeX | 2416 | 15 | — | 0080-elements-1.js |
| mlInsert | 2432 | 11 | — | 0080-elements-1.js |
| mlAction | 2444 | 9 | — | 0080-elements-1.js |
| action | 2453 | 86 | — | 0080-elements-1.js |
| toggleKeyboard | 2540 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2653 | 14 | — | 0080-elements-1.js |
| autosize | 2667 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2689 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2696 | 15 | — | 0080-elements-1.js |
| revealX | 2711 | 15 | — | 0080-elements-1.js |
| focusExpr | 2726 | 10 | — | 0080-elements-1.js |
| normalizeJa | 2740 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 2747 | 12 | — | 0090-elements-2.js |
| normalizeField | 2759 | 7 | — | 0090-elements-2.js |
| noteField | 2776 | 9 | — | 0090-elements-2.js |
| stepField | 2785 | 13 | — | 0090-elements-2.js |
| syncTyping | 2800 | 1 | — | 0090-elements-2.js |
| exprChanged | 2801 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 2822 | 1 | — | 0090-elements-2.js |
| updateMathView | 2826 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 2856 | 8 | — | 0090-elements-2.js |
| mathMarks | 2867 | 9 | — | 0090-elements-2.js |
| naturalSource | 2879 | 8 | — | 0090-elements-2.js |
| revealAt | 2887 | 10 | — | 0090-elements-2.js |
| revealIn | 2898 | 5 | — | 0090-elements-2.js |
| inputNotes | 2932 | 72 | — | 0090-elements-2.js |
| withNotes | 3005 | 10 | — | 0090-elements-2.js |
| previewFor | 3017 | 26 | — | 0090-elements-2.js |
| runPreview | 3043 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3081 | 16 | — | 0090-elements-2.js |
| shownText | 3098 | 6 | — | 0090-elements-2.js |
| displayResult | 3104 | 6 | — | 0090-elements-2.js |
| copyResultText | 3112 | 5 | — | 0090-elements-2.js |
| latexOf | 3120 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3154 | 20 | — | 0090-elements-2.js |
| ungroupText | 3176 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3182 | 4 | — | 0090-elements-2.js |
| resultText | 3186 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3197 | 40 | — | 0090-elements-2.js |
| supText | 3250 | 1 | — | 0090-elements-2.js |
| topApprox | 3252 | 13 | — | 0090-elements-2.js |
| resultLines | 3266 | 7 | — | 0090-elements-2.js |
| hasUnits | 3274 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3279 | 7 | — | 0090-elements-2.js |
| numberNodes | 3289 | 41 | — | 0090-elements-2.js |
| plainInto | 3331 | 13 | — | 0090-elements-2.js |
| groupText | 3350 | 14 | — | 0090-elements-2.js |
| mathWords | 3368 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3432 | 8 | — | 0090-elements-2.js |
| mjLoad | 3446 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3466 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3503 | 7 | — | 0090-elements-2.js |
| showResult | 3510 | 20 | — | 0090-elements-2.js |
| fitLines | 3532 | 27 | — | 0090-elements-2.js |
| mathResult | 3565 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3702 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3703 | 6 | — | 0090-elements-2.js |
| endsOpen | 3710 | 1 | — | 0090-elements-2.js |
| localMessage | 3711 | 13 | — | 0090-elements-2.js |
| sayable | 3732 | 1 | — | 0090-elements-2.js |
| POLE | 3733 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 3734 | 1 | — | 0090-elements-2.js |
| typedCall | 3736 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 3747 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 3760 | 1 | — | 0100-giac-1.js |
| casKind | 3761 | 15 | — | 0100-giac-1.js |
| casRuleForm | 3780 | 11 | — | 0100-giac-1.js |
| casUnsolved | 3792 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 3802 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 3812 | 10 | — | 0100-giac-1.js |
| casHint | 3824 | 13 | — | 0100-giac-1.js |
| casLoad | 3840 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 3844 | 9 | — | 0100-giac-1.js |
| casFailText | 3855 | 1 | — | 0100-giac-1.js |
| casPlain | 3862 | 1 | — | 0100-giac-1.js |
| casShownPlain | 3863 | 1 | — | 0100-giac-1.js |
| casPlainReply | 3868 | 6 | — | 0100-giac-1.js |
| casSame | 3875 | 5 | — | 0100-giac-1.js |
| casNum | 3896 | 6 | — | 0100-giac-1.js |
| casClose | 3904 | 5 | — | 0100-giac-1.js |
| ckVerdict | 3909 | 1 | — | 0100-giac-1.js |
| listOf | 3910 | 1 | — | 0100-giac-1.js |
| casCheck | 3911 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4019 | 5 | — | 0100-giac-1.js |
| casDefinite | 4029 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4081 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4113 | 23 | — | 0100-giac-1.js |
| topSplit | 4137 | 9 | — | 0100-giac-1.js |
| casAngled | 4152 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4158 | 12 | — | 0100-giac-1.js |
| casTry | 4170 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4305 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4324 | 65 | — | 0100-giac-1.js |
| topArgs | 4390 | 10 | — | 0100-giac-1.js |
| engineForm | 4404 | 77 | — | 0100-giac-1.js |
| exactAgain | 4492 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4503 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4540 | 15 | — | 0100-giac-1.js |
| quantityName | 4555 | 1 | — | 0100-giac-1.js |
| dimText | 4557 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4569 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4574 | 25 | — | 0100-giac-1.js |
| showPreview | 4607 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4619 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4620 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4621 | 35 | — | 0100-giac-1.js |
| inchHint | 4659 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4670 | 1 | — | 0100-giac-1.js |
| symbolNote | 4671 | 12 | — | 0100-giac-1.js |
| inchNote | 4683 | 11 | — | 0100-giac-1.js |
| cutMessage | 4695 | 6 | — | 0100-giac-1.js |
| commit | 4714 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 4726 | 233 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 4974 | 1 | — | 0100-giac-1.js |
| keptStale | 4975 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 4977 | 1 | — | 0100-giac-1.js |
| flashRecorded | 4981 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 4988 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 5032 | 19 | — | 0100-giac-1.js |
| releaseKept | 5053 | 31 | kept | 0100-giac-1.js |
| keptCut | 5089 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5137 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5158 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5168 | 16 | — | 0100-giac-1.js |
| definitionMade | 5184 | 27 | — | 0100-giac-1.js |
| setInput | 5212 | 8 | — | 0100-giac-1.js |
| ansResolved | 5226 | 13 | — | 0110-giac-2.js |
| ansAgain | 5244 | 22 | ansLater | 0110-giac-2.js |
| announce | 5289 | 7 | — | 0110-giac-2.js |
| formBoxes | 5322 | 1 | — | 0110-giac-2.js |
| cfRow | 5324 | 1 | — | 0110-giac-2.js |
| cfCol | 5325 | 1 | — | 0110-giac-2.js |
| cfOp | 5326 | 1 | — | 0110-giac-2.js |
| cfBig | 5327 | 1 | — | 0110-giac-2.js |
| cfT | 5328 | 1 | — | 0110-giac-2.js |
| cfLbl | 5329 | 1 | — | 0110-giac-2.js |
| textWidth | 5429 | 1 | — | 0110-giac-2.js |
| cfTeX | 5431 | 1 | — | 0110-giac-2.js |
| renderTeX | 5432 | 4 | — | 0110-giac-2.js |
| scanBox | 5440 | 11 | — | 0110-giac-2.js |
| boxText | 5452 | 5 | — | 0110-giac-2.js |
| isName | 5457 | 1 | — | 0110-giac-2.js |
| asUnknown | 5460 | 5 | — | 0110-giac-2.js |
| formUnknown | 5468 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5470 | 9 | — | 0110-giac-2.js |
| formVar | 5480 | 5 | — | 0110-giac-2.js |
| formValue | 5485 | 10 | — | 0110-giac-2.js |
| eqNames | 5496 | 4 | — | 0110-giac-2.js |
| countEq | 5500 | 1 | — | 0110-giac-2.js |
| formProblems | 5502 | 36 | — | 0110-giac-2.js |
| formMissing | 5539 | 9 | — | 0110-giac-2.js |
| openForm | 5549 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5670 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 5732 | 24 | — | 0110-giac-2.js |
| matrixLayout | 5756 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 5806 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 5810 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 5845 | 7 | — | 0110-giac-2.js |
| showCellPos | 5852 | 5 | — | 0110-giac-2.js |
| matrixExpr | 5857 | 26 | — | 0110-giac-2.js |
| equationsLayout | 5885 | 10 | — | 0110-giac-2.js |
| saveEqCells | 5895 | 1 | — | 0110-giac-2.js |
| buildEquations | 5896 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 5930 | 2 | — | 0110-giac-2.js |
| removeEquation | 5932 | 10 | — | 0110-giac-2.js |
| eqVarNames | 5943 | 6 | — | 0110-giac-2.js |
| eqSide | 5950 | 5 | — | 0110-giac-2.js |
| solveExpr | 5955 | 13 | — | 0110-giac-2.js |
| matrixProblem | 5969 | 4 | — | 0110-giac-2.js |
| closeForm | 5973 | 11 | editTarget | 0110-giac-2.js |
| formNext | 5985 | 4 | — | 0110-giac-2.js |
| focusBox | 5992 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6001 | 11 | — | 0110-giac-2.js |
| formEnter | 6015 | 17 | — | 0110-giac-2.js |
| formChanged | 6032 | 63 | — | 0110-giac-2.js |
| revealResult | 6099 | 14 | — | 0110-giac-2.js |
| formInsert | 6114 | 17 | — | 0110-giac-2.js |
| formCalculate | 6131 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6156 | 8 | — | 0110-giac-2.js |
| formRestore | 6164 | 8 | — | 0110-giac-2.js |
| formRemember | 6173 | 19 | — | 0110-giac-2.js |
| keepDraft | 6195 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6200 | 5 | — | 0110-giac-2.js |
| formStep | 6206 | 14 | — | 0110-giac-2.js |
| formClear | 6220 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6231 | 23 | — | 0110-giac-2.js |
| matrixCells | 6255 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6265 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6278 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6295 | 6 | — | 0110-giac-2.js |
| pasteValue | 6303 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6311 | 10 | — | 0110-giac-2.js |
| pastedValues | 6322 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6333 | 48 | — | 0110-giac-2.js |
| pastedExpr | 6388 | 8 | — | 0110-giac-2.js |
| pasteToHistory | 6396 | 26 | — | 0110-giac-2.js |
| undoPasteToHistory | 6422 | 27 | — | 0110-giac-2.js |
| parseBlock | 6449 | 17 | — | 0110-giac-2.js |
| formPaste | 6466 | 42 | — | 0110-giac-2.js |
| splitTop | 6510 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6521 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6564 | 8 | — | 0110-giac-2.js |
| hasX | 6578 | 1 | — | 0110-giac-2.js |
| hasVar | 6579 | 1 | — | 0110-giac-2.js |
| r6 | 6580 | 1 | — | 0110-giac-2.js |
| eqVars | 6581 | 4 | — | 0110-giac-2.js |
| formGraphable | 6585 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6605 | 11 | — | 0110-giac-2.js |
| around | 6616 | 1 | — | 0110-giac-2.js |
| pairText | 6617 | 1 | — | 0110-giac-2.js |
| formGraph | 6618 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 6702 | 11 | — | 0120-giac-3.js |
| plotSystem | 6714 | 15 | — | 0120-giac-3.js |
| matrixRows | 6740 | 15 | — | 0120-giac-3.js |
| graphRoute | 6755 | 32 | — | 0120-giac-3.js |
| graphOf | 6787 | 23 | — | 0120-giac-3.js |
| graphLabel | 6811 | 2 | — | 0120-giac-3.js |
| plottable | 6818 | 3 | — | 0120-giac-3.js |
| updateNextBox | 6827 | 1 | — | 0120-giac-3.js |
| beforeClose | 6829 | 4 | — | 0120-giac-3.js |
| selectBox | 6835 | 17 | — | 0120-giac-3.js |
| firstPart | 6854 | 5 | — | 0120-giac-3.js |
| lineRefs | 6866 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 6867 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 6889 | 16 | — | 0120-giac-3.js |
| insertText | 6908 | 7 | — | 0120-giac-3.js |
| wrapValue | 6915 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 6929 | 7 | — | 0120-giac-3.js |
| roundHowText | 6937 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 6943 | 20 | — | 0120-giac-3.js |
| approxDecimal | 6968 | 4 | — | 0120-giac-3.js |
| halfUlp | 6973 | 5 | — | 0120-giac-3.js |
| applyUnc | 6980 | 9 | — | 0120-giac-3.js |
| settlePM | 6993 | 1 | — | 0120-giac-3.js |
| settleUnc | 6998 | 14 | — | 0120-giac-3.js |
| pmRight | 7030 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7031 | 1 | — | 0120-giac-3.js |
| lossKind | 7032 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7047 | 1 | — | 0120-giac-3.js |
| lossFound | 7050 | 17 | — | 0120-giac-3.js |
| settleLoss | 7069 | 31 | — | 0120-giac-3.js |
| lossPreview | 7102 | 6 | — | 0120-giac-3.js |
| decParts | 7109 | 6 | — | 0120-giac-3.js |
| sigDigits | 7116 | 1 | — | 0120-giac-3.js |
| roundSig | 7118 | 12 | — | 0120-giac-3.js |
| decAgree | 7131 | 7 | — | 0120-giac-3.js |
| curPrecision | 7139 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7143 | 1 | — | 0120-giac-3.js |
| ansBack | 7159 | 10 | ansLater | 0120-giac-3.js |
| hpGet | 7173 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7175 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7179 | 5 | — | 0120-giac-3.js |
| refApprox | 7185 | 10 | — | 0120-giac-3.js |
| refineRefs | 7199 | 19 | — | 0120-giac-3.js |
| endsWithValue | 7230 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7242 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7248 | 4 | — | 0120-giac-3.js |
| insertResult | 7253 | 32 | tapRef | 0120-giac-3.js |
| addTapMark | 7287 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7296 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7298 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7304 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7305 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7313 | 1 | — | 0120-giac-3.js |
| renderHistory | 7321 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7360 | 4 | — | 0120-giac-3.js |
| drawOlder | 7364 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7379 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7383 | 12 | — | 0120-giac-3.js |
| historyItem | 7396 | 52 | — | 0120-giac-3.js |
| fitResultBox | 7450 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7476 | 16 | — | 0120-giac-3.js |
| oneItems | 7497 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7498 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7499 | 11 | — | 0120-giac-3.js |
| oneLines | 7510 | 14 | — | 0120-giac-3.js |
| edgeFade | 7526 | 6 | — | 0120-giac-3.js |
| fadeSel | 7536 | 1 | — | 0120-giac-3.js |
| fadesIn | 7537 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7550 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7559 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7585 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 7636 | 1 | — | 0120-giac-3.js |
| lineFsApply | 7637 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 7645 | 32 | sheetResolve | 0120-giac-3.js |
| historyMenu | 7677 | 89 | — | 0120-giac-3.js |
| functionOfX | 7769 | 8 | — | 0120-giac-3.js |
| outerParens | 7778 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 7797 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 7856 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 7866 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 7876 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 7889 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 7893 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 7905 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 7916 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 7919 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 7939 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 7945 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 7946 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 7953 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 7980 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8000 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8110 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8152 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8341 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8406 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8438 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8458 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9570 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9582 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 9605 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 9608 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 9612 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 9629 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 9630 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 9642 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 9653 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 9715 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 9754 | 112 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 9867 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 9909 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 9916 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 9917 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 9930 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 9931 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 9932 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 9938 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 9964 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 9972 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10038 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10080 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10089 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10098 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10107 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10117 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10131 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10147 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10152 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10164 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10165 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10166 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10167 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10171 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10174 | 7 | — | 0150-a-line-of-the.js |
| ansIdx | 10182 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10183 | 9 | — | 0150-a-line-of-the.js |
| snapEntry | 10195 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10196 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10198 | 26 | — | 0150-a-line-of-the.js |
| editDependents | 10226 | 12 | — | 0150-a-line-of-the.js |
| isAnsNow | 10241 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10242 | 10 | — | 0150-a-line-of-the.js |
| redrawEntries | 10252 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10265 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10299 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10311 | 91 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10403 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10412 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10429 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10438 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10459 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10465 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10486 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10492 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10502 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 10517 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 10549 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 10554 | 36 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 10591 | 9 | undoText | 0150-a-line-of-the.js |
| panel | 10604 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 10648 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 10715 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 10723 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 10743 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 10748 | 14 | — | 0160-examples.js |
| runStarter | 10762 | 6 | nextOpts | 0160-examples.js |
| useExample | 10910 | 5 | — | 0160-examples.js |
| openExamples | 10915 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 10949 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 10984 | 7 | — | 0170-catalogs.js |
| catName | 11028 | 1 | — | 0170-catalogs.js |
| openCatalog | 11163 | 73 | — | 0170-catalogs.js |
| catalogRow | 11236 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11269 | 11 | — | 0170-catalogs.js |
| useItem | 11280 | 5 | — | 0170-catalogs.js |
| unitText | 11322 | 5 | — | 0170-catalogs.js |
| loadSugData | 11327 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11334 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11362 | 11 | — | 0170-catalogs.js |
| lookupUnit | 11373 | 15 | — | 0170-catalogs.js |
| unitsIn | 11390 | 14 | — | 0170-catalogs.js |
| unitNote | 11404 | 1 | — | 0170-catalogs.js |
| conversionChips | 11406 | 13 | — | 0170-catalogs.js |
| nameChips | 11421 | 38 | — | 0170-catalogs.js |
| unitCategory | 11460 | 4 | — | 0170-catalogs.js |
| showSuggest | 11464 | 11 | — | 0170-catalogs.js |
| applySuggest | 11476 | 15 | — | 0170-catalogs.js |
| ARG_WORDS | 11496 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 11536 | 62 | — | 0170-catalogs.js |
| argContext | 11603 | 18 | — | 0170-catalogs.js |
| updateArgHint | 11621 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 11656 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 11684 | 1 | — | 0180-plot.js |
| topParts | 11686 | 12 | — | 0180-plot.js |
| topEquals | 11699 | 9 | — | 0180-plot.js |
| lineItems | 11711 | 28 | — | 0180-plot.js |
| equal2dKey | 11743 | 1 | — | 0180-plot.js |
| equal2dFor | 11744 | 9 | — | 0180-plot.js |
| plotItems | 11753 | 7 | — | 0180-plot.js |
| boxKind | 11761 | 1 | — | 0180-plot.js |
| tRange | 11763 | 1 | — | 0180-plot.js |
| sampleCurve | 11765 | 27 | — | 0180-plot.js |
| marchCells | 11794 | 48 | — | 0180-plot.js |
| gridAxis | 11842 | 1 | — | 0180-plot.js |
| computeImplicit | 11844 | 45 | — | 0180-plot.js |
| implicitWindow | 11890 | 8 | — | 0180-plot.js |
| shownExpr | 11901 | 1 | — | 0180-plot.js |
| setItems | 11902 | 25 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 11939 | 1 | — | 0190-sliders.js |
| sliderLetters | 11941 | 13 | — | 0190-sliders.js |
| withSliders | 11955 | 4 | — | 0190-sliders.js |
| sliderOf | 11962 | 9 | — | 0190-sliders.js |
| sliderSet | 11971 | 5 | — | 0190-sliders.js |
| sliderNum | 11977 | 5 | — | 0190-sliders.js |
| sliderValues | 11982 | 5 | — | 0190-sliders.js |
| sliderShown | 11987 | 1 | — | 0190-sliders.js |
| sliderBox | 11990 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12116 | 22 | — | 0190-sliders.js |
| sliderGif | 12140 | 39 | — | 0190-sliders.js |
| frameWithBand | 12180 | 12 | — | 0190-sliders.js |
| closedCurve | 12194 | 6 | — | 0190-sliders.js |
| selfCrossings | 12206 | 35 | — | 0190-sliders.js |
| crossesItself | 12241 | 38 | — | 0190-sliders.js |
| overlapShare | 12282 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12318 | 1 | — | 0190-sliders.js |
| curveValue | 12319 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12333 | 23 | — | 0190-sliders.js |
| computeCurves | 12356 | 9 | — | 0190-sliders.js |
| curvesBox | 12366 | 8 | — | 0190-sliders.js |
| drawCurves | 12374 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12394 | 10 | — | 0190-sliders.js |
| openPlot | 12404 | 174 | — | 0190-sliders.js |
| openPlotWith | 12586 | 30 | — | 0190-sliders.js |
| askEngine | 12622 | 4 | — | 0190-sliders.js |
| numValue | 12630 | 4 | — | 0190-sliders.js |
| exactText | 12635 | 4 | — | 0190-sliders.js |
| applyPending | 12640 | 35 | — | 0190-sliders.js |
| compute | 12675 | 84 | — | 0190-sliders.js |
| autoView | 12759 | 50 | — | 0190-sliders.js |
| ctlRoom | 12810 | 4 | — | 0190-sliders.js |
| withoutRoom | 12815 | 5 | — | 0190-sliders.js |
| gifRoom | 12821 | 5 | — | 0190-sliders.js |
| niceStep | 12826 | 6 | — | 0190-sliders.js |
| engineNum | 12833 | 3 | — | 0190-sliders.js |
| fmt | 12837 | 7 | — | 0190-sliders.js |
| gridValues | 12846 | 8 | — | 0190-sliders.js |
| viewOk | 12855 | 4 | — | 0190-sliders.js |
| draw | 12859 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 12970 | 27 | — | 0190-sliders.js |
| shortValue | 12999 | 10 | — | 0190-sliders.js |
| zoom | 13009 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13040 | 134 | — | 0190-sliders.js |
| showPoint | 13174 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13200 | 42 | — | 0200-calculus-in-the-2d.js |
| measRound | 13246 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13247 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13252 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13268 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13272 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13273 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13288 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13314 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13321 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13336 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13377 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13381 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13382 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13384 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13393 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13404 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13415 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13426 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13450 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13463 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 13484 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 13491 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 13498 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 13517 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 13535 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 13537 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 13550 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 13577 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 13579 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 13584 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 13597 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 13605 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 13607 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 13626 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 13649 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 13655 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 13662 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 13681 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 13707 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 13719 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 13732 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 13739 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 13740 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 13742 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 13743 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 13749 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 13766 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 13793 | 61 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 13860 | 56 | — | 0230-area.js |
| syncAreaBox | 13917 | 8 | — | 0230-area.js |
| setAreaOpen | 13927 | 11 | — | 0230-area.js |
| revToggled | 13940 | 11 | — | 0230-area.js |
| revFailed | 13959 | 6 | — | 0230-area.js |
| revLit | 13965 | 1 | — | 0230-area.js |
| revTo3d | 13966 | 25 | — | 0230-area.js |
| revHint | 13993 | 5 | — | 0230-area.js |
| revReady | 14000 | 7 | — | 0230-area.js |
| buildShapes | 14011 | 27 | — | 0230-area.js |
| buildShapes2d | 14038 | 1 | — | 0230-area.js |
| drawShape2d | 14041 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14052 | 19 | — | 0230-area.js |
| areaG | 14071 | 1 | — | 0230-area.js |
| areaTyped | 14075 | 1 | — | 0230-area.js |
| areaPairChanged | 14076 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14143 | 16 | — | 0230-area.js |
| findCrossings | 14161 | 32 | — | 0230-area.js |
| niceNumber | 14195 | 14 | — | 0230-area.js |
| short | 14209 | 1 | — | 0230-area.js |
| numberPart | 14211 | 4 | — | 0230-area.js |
| splitRoots | 14216 | 8 | — | 0230-area.js |
| computeArea | 14227 | 9 | — | 0230-area.js |
| areaKey | 14237 | 4 | — | 0230-area.js |
| showAreaMode | 14241 | 7 | — | 0230-area.js |
| setAreaMode | 14248 | 11 | — | 0230-area.js |
| revealArea | 14260 | 9 | — | 0230-area.js |
| computeAreaOnly | 14270 | 72 | — | 0230-area.js |
| numberPartVec | 14342 | 1 | — | 0230-area.js |
| seriesY | 14345 | 11 | — | 0230-area.js |
| drawArea | 14356 | 88 | — | 0230-area.js |
| fmtK | 14445 | 5 | — | 0230-area.js |
| revState | 14451 | 4 | — | 0230-area.js |
| revUndoable | 14455 | 12 | — | 0230-area.js |
| revRestore | 14467 | 7 | — | 0230-area.js |
| revOpen | 14475 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 14494 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 14495 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 14497 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 14500 | 8 | — | 0240-solids-of-revolution.js |
| revAt | 14509 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 14512 | 8 | — | 0240-solids-of-revolution.js |
| revCuts | 14524 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 14558 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 14565 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 14573 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 14593 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 14603 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 14607 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 14662 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 14664 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 14802 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 14829 | 76 | — | 0240-solids-of-revolution.js |
| buildRevolution | 14908 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15050 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15082 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15095 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15111 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15112 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15114 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15126 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15139 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15146 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15150 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15161 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15367 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15384 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 15550 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 15568 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 15571 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 15595 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 15615 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 15622 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 15647 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 15660 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 15726 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 15839 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 15874 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 15887 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 15916 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 15938 | 1 | — | 0260-volume.js |
| shapeTo3d | 15940 | 7 | — | 0260-volume.js |
| buildVolume3d | 15947 | 141 | — | 0260-volume.js |
| volumeAuto | 16090 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16102 | 5 | — | 0260-volume.js |
| drawSphere | 16109 | 25 | — | 0260-volume.js |
| clearVolume | 16135 | 8 | — | 0260-volume.js |
| setVolumeShade | 16145 | 14 | — | 0260-volume.js |
| solidNow | 16167 | 7 | — | 0260-volume.js |
| showSolidValues | 16174 | 17 | — | 0260-volume.js |
| solidRefresh | 16192 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16197 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16204 | 30 | — | 0260-volume.js |
| volumeSetup | 16235 | 10 | — | 0260-volume.js |
| realRegion | 16255 | 9 | — | 0260-volume.js |
| findRealRegion | 16264 | 58 | — | 0260-volume.js |
| signChanges | 16323 | 9 | — | 0260-volume.js |
| polar | 16332 | 1 | — | 0260-volume.js |
| regionExpr | 16335 | 6 | — | 0260-volume.js |
| regionNumeric | 16343 | 10 | — | 0260-volume.js |
| regionDigits | 16354 | 1 | — | 0260-volume.js |
| regionExact | 16360 | 1 | — | 0260-volume.js |
| regionIntegral | 16363 | 9 | — | 0260-volume.js |
| aboutValue | 16373 | 1 | — | 0260-volume.js |
| computeVolume | 16376 | 32 | — | 0260-volume.js |
| encOffer | 16411 | 9 | — | 0260-volume.js |
| computeSurface | 16422 | 64 | — | 0260-volume.js |
| encD | 16509 | 1 | — | 0260-volume.js |
| encGrid | 16511 | 5 | — | 0260-volume.js |
| encParts | 16517 | 22 | — | 0260-volume.js |
| encEdge | 16541 | 14 | — | 0260-volume.js |
| nearSimples | 16556 | 12 | — | 0260-volume.js |
| nearSimple | 16568 | 1 | — | 0260-volume.js |
| shiftSq | 16570 | 1 | — | 0260-volume.js |
| encValues | 16572 | 1 | — | 0260-volume.js |
| encRound | 16574 | 39 | — | 0260-volume.js |
| encRect | 16615 | 33 | — | 0260-volume.js |
| encSum | 16650 | 28 | — | 0260-volume.js |
| encNumeric | 16680 | 6 | — | 0260-volume.js |
| encText | 16687 | 12 | — | 0260-volume.js |
| encExpr | 16701 | 13 | — | 0260-volume.js |
| encIntegral | 16716 | 20 | — | 0260-volume.js |
| encRegion | 16739 | 34 | — | 0260-volume.js |
| computeEnclosed | 16774 | 72 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 16863 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 16864 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 16878 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 16895 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 16897 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 16996 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17068 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17085 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17085 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17087 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17094 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17109 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17117 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17123 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17157 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17167 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17178 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17262 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17268 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17286 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17359 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17361 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17370 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17395 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17426 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 17492 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 17512 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 17525 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 17536 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 17537 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 17543 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 17593 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 17594 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 17600 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 17624 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 17633 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 17664 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 17671 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 17674 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 17681 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 17699 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 17703 | 13 | — | 0290-3d-plot-1.js |
| viridis | 17718 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 17723 | 1 | — | 0290-3d-plot-1.js |
| build3d | 17724 | 174 | — | 0290-3d-plot-1.js |
| zRange3d | 17899 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 17912 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 17962 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 17970 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 17986 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18020 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18038 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18039 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18046 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18052 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18064 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18069 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18084 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18103 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18124 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18174 | 10 | — | 0290-3d-plot-1.js |
| labText | 18185 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18188 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18189 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18200 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18215 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18220 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18239 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18254 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18283 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18285 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18287 | 1 | — | 0290-3d-plot-1.js |
| digits | 18289 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18299 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18303 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18310 | 29 | — | 0290-3d-plot-1.js |
| digText | 18340 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18349 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18351 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18353 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18357 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18369 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18449 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 18458 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 18474 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 18481 | 161 | — | 0290-3d-plot-1.js |
| legend3d | 18645 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 18672 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 18701 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 18722 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 18734 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 18747 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 18760 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 18820 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 18823 | 12 | — | 0290-3d-plot-1.js |
| specRims | 18852 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 18930 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 18961 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19003 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19049 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19056 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19062 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19071 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19076 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19082 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19083 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19084 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19088 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19089 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19090 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19098 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19150 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19174 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19231 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19261 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19292 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19316 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19323 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19378 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19385 | 177 | — | 0300-3d-plot-2.js |
| matLook | 19596 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 19615 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 19658 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 19661 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 19662 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 19664 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 19668 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 19674 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 19789 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 19837 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 19857 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 19992 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20005 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20062 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20183 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20348 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20391 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 20591 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 20612 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 20614 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 20625 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 20644 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 20675 | 1 | — | 0310-3d-plot-3.js |
| pp | 20677 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 20680 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 20687 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 20697 | 5 | — | 0310-3d-plot-3.js |
| earClip | 20704 | 32 | — | 0310-3d-plot-3.js |
| revolve | 20742 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 20782 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 20790 | 5 | — | 0310-3d-plot-3.js |
| extrude | 20797 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 20827 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 20829 | 5 | — | 0310-3d-plot-3.js |
| headPts | 20836 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 20853 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 20867 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 20942 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21057 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21127 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21156 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21209 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21234 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21293 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21305 | 251 | — | 0310-3d-plot-3.js |
| modelData | 21557 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 21561 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22344 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22357 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22378 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22409 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 22629 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 22630 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 22632 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 22641 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 22642 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 22644 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 22647 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 22648 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 22654 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 22665 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 22666 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 22679 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 22712 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 22724 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 22744 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 22767 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 22791 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 22812 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 22827 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 22847 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 22872 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 22882 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 22905 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 22934 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 23455 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 23461 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 23463 | 16 | — | 0340-solid-from-a-profile.js |
| pfShape | 23480 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 23538 | 2 | — | 0340-solid-from-a-profile.js |
| pfDensity | 23541 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 23553 | 186 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 23746 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 23749 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 23752 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 23753 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 23754 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 23780 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 23787 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 23799 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 23808 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 23828 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 23851 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 23857 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 23861 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 23880 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 23918 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 23962 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 23996 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 23998 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 23999 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24005 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24007 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24019 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24032 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24044 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24055 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24074 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24087 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24109 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24116 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24128 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24133 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24178 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24206 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24221 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24258 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24326 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 24535 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 24556 | 14 | — | 0380-user-definitions.js |
| noteNames | 24571 | 10 | — | 0380-user-definitions.js |
| defineAgain | 24583 | 20 | — | 0380-user-definitions.js |
| openDefs | 24603 | 148 | — | 0380-user-definitions.js |
| updateVarsBtn | 24752 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 24760 | 15 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 24778 | 9 | — | 0390-exchange-rates.js |
| openRates | 24787 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 24821 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 24828 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 24839 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 24849 | 16 | — | 0400-history-search-selection.js |
| openHistSelect | 24884 | 15 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 24899 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 24910 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 24921 | 10 | selLast | 0400-history-search-selection.js |
| updateSelected | 24931 | 33 | selSeq | 0400-history-search-selection.js |
| answerNumber | 24967 | 12 | — | 0400-history-search-selection.js |
| valueNumber | 24980 | 5 | — | 0400-history-search-selection.js |
| numbersOf | 24987 | 12 | — | 0400-history-search-selection.js |
| selMore | 24999 | 29 | — | 0400-history-search-selection.js |
| numbersTo | 25029 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25034 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25045 | 4 | — | 0400-history-search-selection.js |
| tableAnswer | 25049 | 10 | — | 0400-history-search-selection.js |
| tableExpr | 25062 | 5 | — | 0400-history-search-selection.js |
| copySelectedTable | 25067 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25092 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25117 | 12 | — | 0410-memory-keys.js |
| showMemory | 25129 | 4 | — | 0410-memory-keys.js |
| memOp | 25133 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statsWith | 25183 | 6 | — | 0420-what-is-new.js |
| NEWS | 25192 | 9 | — | 0420-what-is-new.js |
| tryTextbook | 25202 | 5 | — | 0420-what-is-new.js |
| closeNews | 25209 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25210 | 20 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 25245 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 25268 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 25269 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 25272 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 25283 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 25285 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 25314 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 25324 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 25329 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 25338 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 25388 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 25390 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 25406 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 25415 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 25423 | 9 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 25435 | 9 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 25450 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 25457 | 14 | — | 0430-display-digits-per-screen.js |
| seenExact | 25473 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 25476 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 25482 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 25491 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 25501 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 25512 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 25535 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 25556 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 25557 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 25571 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 25577 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 25583 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 25598 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtNum | 25698 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 25726 | 4 | — | 0440-everyday-calculations.js |
| decOf | 25735 | 3 | — | 0440-everyday-calculations.js |
| decAlign | 25738 | 1 | — | 0440-everyday-calculations.js |
| decAdd | 25739 | 1 | — | 0440-everyday-calculations.js |
| decMul | 25740 | 1 | — | 0440-everyday-calculations.js |
| decNeg | 25741 | 1 | — | 0440-everyday-calculations.js |
| decCmp | 25742 | 1 | — | 0440-everyday-calculations.js |
| decDivText | 25745 | 7 | — | 0440-everyday-calculations.js |
| decText | 25754 | 6 | — | 0440-everyday-calculations.js |
| decShown | 25760 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 25765 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 25766 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 25767 | 7 | — | 0440-everyday-calculations.js |
| numBox | 25776 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 25781 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 25792 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 25799 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 25823 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 25826 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 25843 | 18 | — | 0440-everyday-calculations.js |
| exprNum | 25866 | 1 | — | 0440-everyday-calculations.js |
| exprIn | 25867 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 25872 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 25875 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 25878 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 25882 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 25893 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 25912 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26127 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 26145 | 1 | — | 0440-everyday-calculations.js |
| csvText | 26147 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 26155 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 26158 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 26167 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 26174 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 26181 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 26209 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 26210 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 26214 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 26226 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 26240 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 26302 | 25 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 26331 | 67 | — | 0440-everyday-calculations.js |
| splitExact | 26406 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 26419 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 26452 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 26515 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 26517 | 30 | — | 0440-everyday-calculations.js |
| investLine | 26553 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 26560 | 1 | — | 0445-everyday-calculations-2.js |
| money | 26562 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 26563 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 26564 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 26566 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 26567 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 26569 | 8 | — | 0445-everyday-calculations-2.js |
| countExact | 26581 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 26587 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 26590 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 26591 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 26595 | 52 | — | 0445-everyday-calculations-2.js |
| buyLine | 26649 | 9 | — | 0445-everyday-calculations-2.js |
| buyLines | 26658 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 26668 | 84 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 26758 | 66 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 26826 | 41 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 26869 | 68 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 26938 | 33 | — | 0445-everyday-calculations-2.js |
| fxRate | 26975 | 7 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 26982 | 50 | — | 0445-everyday-calculations-2.js |
| eraOf | 27036 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27043 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27045 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 27065 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 27066 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 27067 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 27069 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 27072 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 27073 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 27119 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 27134 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 27138 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 27144 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 27150 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 27196 | 1 | — | 0450-conversion.js |
| fuelFrom | 27197 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 27200 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 27219 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 27221 | 5 | — | 0460-statistics-1.js |
| statNum | 27227 | 12 | — | 0460-statistics-1.js |
| statNumAll | 27242 | 5 | — | 0460-statistics-1.js |
| statVal | 27251 | 4 | — | 0460-statistics-1.js |
| statPlain | 27262 | 16 | — | 0460-statistics-1.js |
| statTextTo | 27283 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 27295 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 27306 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 27319 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 27326 | 4 | — | 0460-statistics-1.js |
| statMedian | 27336 | 1 | — | 0460-statistics-1.js |
| statSum | 27340 | 5 | — | 0460-statistics-1.js |
| statOne | 27346 | 17 | — | 0460-statistics-1.js |
| allSame | 27366 | 1 | — | 0460-statistics-1.js |
| statLine | 27369 | 17 | — | 0460-statistics-1.js |
| statR2 | 27388 | 10 | — | 0460-statistics-1.js |
| statModels | 27399 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 27518 | 5 | — | 0460-statistics-1.js |
| noteExpand | 27528 | 14 | — | 0460-statistics-1.js |
| slipKey | 27570 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 27572 | 155 | — | 0460-statistics-1.js |
| importDecode | 27742 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 27759 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 27780 | 7 | — | 0460-statistics-1.js |
| importParse | 27788 | 33 | — | 0460-statistics-1.js |
| importFailText | 27821 | 9 | — | 0460-statistics-1.js |
| messageSheet | 27832 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 27847 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 27922 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 27947 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 27953 | 2 | — | 0460-statistics-1.js |
| noteWord | 27956 | 1 | — | 0460-statistics-1.js |
| noteUses | 27958 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 27967 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 28618 | 9 | — | 0460-statistics-1.js |
| DISTS | 28628 | 7 | — | 0460-statistics-1.js |
| distCheck | 28637 | 7 | — | 0460-statistics-1.js |
| distPdf | 28645 | 14 | — | 0460-statistics-1.js |
| distMoments | 28660 | 7 | — | 0470-statistics-2.js |
| distRange | 28667 | 8 | — | 0470-statistics-2.js |
| distExpr | 28678 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 28695 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 28738 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 28766 | 15 | — | 0470-statistics-2.js |
| niceTicks | 28782 | 8 | — | 0470-statistics-2.js |
| tickNum | 28790 | 1 | — | 0470-statistics-2.js |
| binStep | 28794 | 10 | — | 0470-statistics-2.js |
| statPoly | 28805 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 28826 | 1 | — | 0470-statistics-2.js |
| fitLocked | 28828 | 1 | — | 0470-statistics-2.js |
| openStatsTool | 28829 | 695 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 29524 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 29887 | 1 | — | 0480-tools-1.js |
| toolMatches | 29888 | 6 | — | 0480-tools-1.js |
| toolTexts | 29899 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 29912 | 1 | — | 0480-tools-1.js |
| loadIT0 | 29921 | 4 | — | 0480-tools-1.js |
| toolMoment | 29930 | 1 | — | 0480-tools-1.js |
| toolCopy | 29931 | 1 | — | 0480-tools-1.js |
| toolKeep | 29932 | 1 | — | 0480-tools-1.js |
| toolMemo | 29934 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 29935 | 1 | — | 0480-tools-1.js |
| itApi | 29936 | 8 | — | 0480-tools-1.js |
| loadCAD | 29945 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 29951 | 4 | — | 0480-tools-1.js |
| cadApi | 29955 | 12 | — | 0480-tools-1.js |
| openCAD | 29967 | 4 | — | 0480-tools-1.js |
| pickCad | 29973 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 29998 | 8 | — | 0480-tools-1.js |
| cadArrived | 30006 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 30033 | 1 | — | 0480-tools-1.js |
| loadAR0 | 30036 | 4 | — | 0480-tools-1.js |
| arApi | 30042 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 30049 | 3 | — | 0480-tools-1.js |
| loadTech | 30055 | 4 | — | 0480-tools-1.js |
| jsonOf | 30059 | 1 | — | 0480-tools-1.js |
| techApi | 30060 | 23 | — | 0480-tools-1.js |
| openTech | 30083 | 3 | — | 0480-tools-1.js |
| addToolLine | 30088 | 11 | histPinned | 0480-tools-1.js |
| openToolLine | 30099 | 1 | — | 0480-tools-1.js |
| itKindOf | 30104 | 10 | — | 0480-tools-1.js |
| itWork | 30114 | 4 | — | 0480-tools-1.js |
| itPreview | 30119 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 30127 | 6 | — | 0480-tools-1.js |
| updateItBand | 30136 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 30152 | 3 | — | 0480-tools-1.js |
| useTool | 30155 | 11 | — | 0480-tools-1.js |
| toolRow | 30166 | 5 | — | 0480-tools-1.js |
| openTools | 30171 | 34 | — | 0480-tools-1.js |
| PH_CATS | 30214 | 2 | — | 0480-tools-1.js |
| PV | 30217 | 23 | — | 0480-tools-1.js |
| PHYS | 30242 | 144 | — | 0480-tools-1.js |
| sigDigits | 30387 | 8 | — | 0480-tools-1.js |
| sigRound | 30397 | 13 | — | 0480-tools-1.js |
| unitShow | 30411 | 1 | — | 0480-tools-1.js |
| supNum | 30412 | 1 | — | 0480-tools-1.js |
| unitDim | 30415 | 8 | — | 0480-tools-1.js |
| physValue | 30425 | 11 | — | 0480-tools-1.js |
| physParse | 30437 | 6 | — | 0480-tools-1.js |
| physSolve | 30444 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 30484 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 30681 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 30682 | 1 | — | 0480-tools-1.js |
| prRng | 30685 | 5 | — | 0480-tools-1.js |
| prGcd | 30690 | 1 | — | 0480-tools-1.js |
| prQ | 30691 | 1 | — | 0480-tools-1.js |
| prQtext | 30692 | 1 | — | 0480-tools-1.js |
| prPoly | 30695 | 9 | — | 0480-tools-1.js |
| prMake | 30705 | 75 | — | 0480-tools-1.js |
| prSteps | 30781 | 1 | — | 0480-tools-1.js |
| prAsk | 30782 | 6 | — | 0480-tools-1.js |
| prAnswer | 30789 | 8 | — | 0480-tools-1.js |
| prParts | 30798 | 7 | — | 0480-tools-1.js |
| prJudge | 30806 | 23 | — | 0480-tools-1.js |
| prHint | 30830 | 11 | — | 0480-tools-1.js |
| prRedo | 30841 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 30842 | 1 | — | 0480-tools-1.js |
| prRedoDel | 30843 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 30847 | 2 | — | 0480-tools-1.js |
| prIsIT | 30849 | 1 | — | 0480-tools-1.js |
| prSub | 30850 | 1 | — | 0480-tools-1.js |
| prGroup4 | 30851 | 1 | — | 0480-tools-1.js |
| prMakeIT | 30852 | 76 | — | 0480-tools-1.js |
| prAskIT | 30928 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 30954 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 30966 | 18 | — | 0480-tools-1.js |
| prHintIT | 30985 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 31013 | 32 | — | 0480-tools-1.js |
| itGoName | 31161 | 6 | — | 0490-tools-2.js |
| itGo | 31167 | 4 | — | 0490-tools-2.js |
| itIndexInto | 31172 | 23 | — | 0490-tools-2.js |
| openITIndex | 31195 | 12 | — | 0490-tools-2.js |
| prPrintPage | 31209 | 13 | — | 0490-tools-2.js |
| prPrint | 31222 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 31232 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 31342 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 31426 | 1 | — | 0490-tools-2.js |
| cardOf | 31435 | 1 | — | 0490-tools-2.js |
| levelName | 31436 | 1 | — | 0490-tools-2.js |
| openLearn | 31437 | 29 | — | 0490-tools-2.js |
| cardGraph | 31467 | 34 | — | 0490-tools-2.js |
| cardExample | 31502 | 18 | — | 0490-tools-2.js |
| cardSection | 31520 | 1 | — | 0490-tools-2.js |
| openCard | 31522 | 34 | — | 0490-tools-2.js |
| autoArgs | 31557 | 10 | — | 0490-tools-2.js |
| openAutoCard | 31567 | 27 | — | 0490-tools-2.js |
| keyWhere | 31598 | 8 | — | 0490-tools-2.js |
| howShown | 31606 | 1 | — | 0490-tools-2.js |
| howGo | 31607 | 1 | — | 0490-tools-2.js |
| howRow | 31608 | 9 | — | 0490-tools-2.js |
| cardForLine | 31618 | 24 | — | 0490-tools-2.js |
| cardKeys | 31643 | 1 | — | 0490-tools-2.js |
| cardHow | 31648 | 7 | — | 0490-tools-2.js |
| lsE | 31656 | 1 | — | 0490-tools-2.js |
| lsS | 31657 | 1 | — | 0490-tools-2.js |
| lessonFill | 31668 | 10 | — | 0490-tools-2.js |
| prHow | 31679 | 1 | — | 0490-tools-2.js |
| unitSheet | 31682 | 10 | — | 0490-tools-2.js |
| newestLine | 31695 | 1 | — | 0490-tools-2.js |
| openToolId | 31696 | 1 | — | 0490-tools-2.js |
| open3dTry | 31697 | 7 | — | 0490-tools-2.js |
| needLine | 31704 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 31705 | 36 | — | 0490-tools-2.js |
| openAppCard | 31741 | 9 | — | 0490-tools-2.js |
| ownFormulas | 31760 | 4 | — | 0490-tools-2.js |
| openAreaTool | 31765 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 31773 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 31785 | 8 | — | 0500-lists.js |
| openLists | 31793 | 6 | — | 0500-lists.js |
| recalcWithDigits | 31803 | 38 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 31856 | 2 | — | 0510-result-actions.js |
| copyActs | 31858 | 1 | — | 0510-result-actions.js |
| valueSheet | 31859 | 6 | — | 0510-result-actions.js |
| resultSheet | 31867 | 12 | — | 0510-result-actions.js |
| shownToEngine | 31881 | 7 | — | 0510-result-actions.js |
| keepResult | 31893 | 43 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 32050 | 198 | S, lastSaved | 0520-settings.js |
| settingsChanged | 32248 | 31 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 32281 | 10 | — | 0520-settings.js |
| fitBar | 32295 | 8 | — | 0520-settings.js |
| setPrecisionNow | 32306 | 10 | — | 0520-settings.js |
| precisionSheet | 32317 | 14 | — | 0520-settings.js |
| cycle | 32331 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 32357 | 5 | — | 0530-about.js |
| shareApp | 32363 | 6 | — | 0530-about.js |
| sendFeedback | 32371 | 9 | — | 0530-about.js |
| openAbout | 32380 | 51 | — | 0530-about.js |
| loadLicenses | 32432 | 10 | — | 0530-about.js |
| openLicenses | 32442 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| proPrompt | 32475 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 32512 | 5 | — | 0540-pro.js |
| openTerms | 32520 | 1 | — | 0540-pro.js |
| cautionLine | 32526 | 4 | — | 0540-pro.js |
| joinSentences | 32531 | 4 | — | 0540-pro.js |
| PRO_FIXED | 32536 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 32548 | 1 | — | 0540-pro.js |
| PRO_LINE | 32550 | 24 | — | 0540-pro.js |
| PRO_INFO | 32575 | 32 | — | 0540-pro.js |
| proFeatures | 32611 | 7 | — | 0540-pro.js |
| proIco | 32641 | 6 | — | 0540-pro.js |
| freeFeatures | 32648 | 6 | — | 0540-pro.js |
| openPro | 32654 | 7 | — | 0540-pro.js |
| proStrip | 32665 | 18 | — | 0540-pro.js |
| fillPro | 32683 | 78 | — | 0540-pro.js |
| buyPro | 32761 | 4 | — | 0540-pro.js |
| restorePro | 32765 | 5 | — | 0540-pro.js |
| proChanged | 32771 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 32787 | 30 | — | 0550-export.js |
| plainNumber | 32818 | 5 | — | 0550-export.js |
| clearHistImport | 32831 | 4 | histImport | 0550-export.js |
| importHistory | 32835 | 6 | histImport | 0550-export.js |
| fitFormOk | 32855 | 1 | — | 0550-export.js |
| histArith | 32856 | 15 | — | 0550-export.js |
| histValueOk | 32871 | 1 | — | 0550-export.js |
| histDec | 32879 | 1 | — | 0550-export.js |
| histKindCell | 32885 | 1 | — | 0550-export.js |
| histSolFits | 32891 | 7 | — | 0550-export.js |
| histValueFits | 32901 | 13 | — | 0550-export.js |
| histToolFromFile | 32918 | 15 | — | 0550-export.js |
| histKeyExpr | 32934 | 1 | — | 0550-export.js |
| histFromComma | 32936 | 7 | — | 0550-export.js |
| histFromFile | 32947 | 6 | — | 0550-export.js |
| histExprFromFile | 32956 | 4 | — | 0550-export.js |
| histMinute | 32962 | 1 | — | 0550-export.js |
| histFileSame | 32975 | 21 | — | 0550-export.js |
| histAnswerKey | 32999 | 6 | — | 0550-export.js |
| histSameLine | 33005 | 7 | — | 0550-export.js |
| renumberRead | 33016 | 12 | histNo | 0550-export.js |
| histTimeFromFile | 33029 | 6 | — | 0550-export.js |
| parseHistoryFile | 33036 | 66 | — | 0550-export.js |
| histCsvKey | 33109 | 1 | — | 0550-export.js |
| readHistoryFile | 33118 | 66 | histPinned | 0550-export.js |
| historyFileText | 33188 | 1 | — | 0550-export.js |
| exportHistory | 33191 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 33222 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 33227 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 33235 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 33245 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 33251 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 33260 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 33278 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 33308 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 33331 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 33338 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 33373 | 7 | — | 0570-back-pause.js |
| resetKeys | 33384 | 14 | — | 0570-back-pause.js |
| resetSheet | 33398 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 33423 | 12 | — | 0570-back-pause.js |
| undoReady | 33437 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 33441 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 33443 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 33446 | 7 | — | 0570-back-pause.js |
| resetAll | 33453 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 33483 | 5 | — | 0570-back-pause.js |
| putBackDefs | 33489 | 10 | — | 0570-back-pause.js |
| resetUndo | 33499 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 33559 | 7 | — | 0570-back-pause.js |
| backupPartOf | 33568 | 9 | — | 0570-back-pause.js |
| plainObj | 33577 | 1 | — | 0570-back-pause.js |
| nameOk | 33579 | 1 | — | 0570-back-pause.js |
| textOk | 33580 | 1 | — | 0570-back-pause.js |
| defVarOk | 33581 | 1 | — | 0570-back-pause.js |
| defFuncOk | 33582 | 1 | — | 0570-back-pause.js |
| backupValue | 33584 | 38 | — | 0570-back-pause.js |
| backupCheck | 33625 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 33674 | 4 | — | 0570-back-pause.js |
| utf8Size | 33699 | 10 | — | 0570-back-pause.js |
| megabytes | 33709 | 1 | — | 0570-back-pause.js |
| groupedInt | 33710 | 1 | — | 0570-back-pause.js |
| backupOver | 33712 | 35 | — | 0570-back-pause.js |
| backupData | 33748 | 23 | — | 0570-back-pause.js |
| backupExport | 33771 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 33808 | 12 | — | 0570-back-pause.js |
| backupImportPick | 33822 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 33840 | 13 | — | 0570-back-pause.js |
| backupArrived | 33854 | 7 | — | 0570-back-pause.js |
| backupSheet | 33862 | 25 | sheetResolve | 0570-back-pause.js |
| backupApply | 33888 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 33937 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 33938 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 33971 | 3 | — | 0580-boot.js |
| activeSkin | 33974 | 1 | — | 0580-boot.js |
| skinFace | 33976 | 6 | — | 0580-boot.js |
| openSettingAt | 33983 | 8 | — | 0580-boot.js |
| openThemes | 33992 | 5 | — | 0580-boot.js |
| closeSkinTip | 34002 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 34003 | 21 | skinTip | 0580-boot.js |
| tellBars | 34027 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 34037 | 7 | — | 0580-boot.js |
| addKeyHint | 34045 | 4 | — | 0580-boot.js |
| syncKeyHints | 34049 | 6 | — | 0580-boot.js |
| fitKeyHints | 34057 | 13 | — | 0580-boot.js |
| applyTheme | 34071 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 34102 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 34126 | 20 | — | 0580-boot.js |
| chooseLanguage | 34149 | 5 | — | 0580-boot.js |
| langAutoLabel | 34155 | 5 | — | 0580-boot.js |
| langAutoNote | 34160 | 1 | — | 0580-boot.js |
| setLanguage | 34161 | 25 | — | 0580-boot.js |
| boot | 34210 | 28 | — | 0580-boot.js |
| startupMark | 34243 | 8 | — | 0580-boot.js |
| startEngine | 34251 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
