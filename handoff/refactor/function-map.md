# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 34,245、ページの関数の一番上の関数 1,491、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 21523 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 28770 | 695 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 27908 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 22896 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21267 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4689 | 233 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 25853 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24288 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15123 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 31987 | 198 | settings | 0520-settings.js |
| liquidPaint | 20353 | 195 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 8115 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openProfileTool | 23515 | 186 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 30425 | 185 | tools | 0480-tools-1.js |
| surfacePaint | 19347 | 177 | 3D plot | 0300-3d-plot-2.js |
| openPlot | 12366 | 174 | sliders (1.15.0) | 0190-sliders.js |
| build3d | 17686 | 174 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15346 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| compute3d | 18443 | 161 | 3D plot | 0290-3d-plot-1.js |
| liquidMesh | 20145 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 29465 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 27513 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 24565 | 148 | user definitions | 0380-user-definitions.js |
| PHYS | 30183 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 15909 | 141 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 14870 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 14626 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13002 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 19819 | 133 | 3D plot | 0300-3d-plot-2.js |
| casTry | 4157 | 130 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10374 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1299 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2247 | 19 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26083 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1198 | 13 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 9846 | 33 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1306 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1753 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 1988 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 24739 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7283 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2212 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 24845 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 27786 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1303 | 43 | 2 | keepLine, releaseKept |
| histSel | 1279 | 12 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1308 | 7 | 2 | liveCell, liveCellOff |
| page | 1588 | 7 | 2 | setPage, settingsChanged |
| sugData | 11259 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 33873 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1279 | 4 | 2 | closeNews, showNews |
| fromBand | 1309 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 446 | 3 | 2 | ansAgain, ansBack |
| committing | 4666 | 3 | 2 | commit, commitWork |
| skinTip | 33938 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1279 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1308 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1379 | 2 | 2 | autoFold, foldKeys |
| stopping | 4666 | 2 | 2 | commit, commitWork |
| refitT | 567 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 629 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1279 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1307 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4666 | 1 | 2 | commitWork, startEngine |
| nextOpts | 10705 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11259 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11259 | 1 | 2 | keepLine, updateSuggest |
| histImport | 32765 | 1 | 2 | clearHistImport, importHistory |
| S | 599 | 79 | 1 | openSettings |
| NF | 669 | 45 | 1 | applyNumFmt |
| commaMode | 669 | 36 | 1 | applyNumFmt |
| engineReady | 2760 | 11 | 1 | startEngine |
| ansNos | 1214 | 8 | 1 | setAnsNos |
| PRO | 815 | 6 | 1 | proChanged |
| keysFolded | 1797 | 6 | 1 | foldKeys |
| dualKeys | 1753 | 5 | 1 | applyDualKeys |
| histTouching | 1322 | 4 | 1 | histTouchEnd |
| rpnKeys | 1706 | 4 | 1 | buildKeypad |
| digitsSeen | 25375 | 4 | 1 | digitsMark |
| histReveal | 1312 | 3 | 1 | revealHistLine |
| pinch | 1439 | 3 | 1 | bindPinch |
| olderJob | 7283 | 3 | 1 | renderHistory |
| engineName | 32284 | 3 | 1 | startEngine |
| toastTimer | 287 | 2 | 1 | toast |
| ansFromPage | 456 | 2 | 1 | setAnsFromPage |
| memory | 1281 | 2 | 1 | memOp |
| liveRes | 1307 | 2 | 1 | showPreview |
| progEl | 1925 | 2 | 1 | progBand |
| previewTimer | 2760 | 2 | 1 | exprChanged |
| busyTimer | 4666 | 2 | 1 | commitWork |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 272 | 1 | — | 0020-helpers.js |
| trf | 275 | 1 | — | 0020-helpers.js |
| debounce | 280 | 1 | — | 0020-helpers.js |
| vibrate | 281 | 1 | — | 0020-helpers.js |
| own | 285 | 1 | — | 0020-helpers.js |
| toast | 290 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 303 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 308 | 4 | — | 0020-helpers.js |
| copyText | 314 | 4 | — | 0020-helpers.js |
| openUrl | 318 | 4 | — | 0020-helpers.js |
| manualLang | 332 | 1 | — | 0020-helpers.js |
| manualUrl | 333 | 1 | — | 0020-helpers.js |
| manualPdf | 334 | 1 | — | 0020-helpers.js |
| loadManual | 335 | 11 | — | 0020-helpers.js |
| openManualWeb | 347 | 4 | — | 0020-helpers.js |
| openManual | 352 | 13 | — | 0020-helpers.js |
| renderManual | 365 | 32 | — | 0020-helpers.js |
| manualGo | 397 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 462 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 545 | 1 | — | 0040-settings.js |
| clampText | 546 | 1 | — | 0040-settings.js |
| textFactor | 547 | 1 | — | 0040-settings.js |
| textScale | 548 | 1 | — | 0040-settings.js |
| histScale | 549 | 1 | — | 0040-settings.js |
| wrapMode | 557 | 1 | — | 0040-settings.js |
| wrapChars | 558 | 1 | — | 0040-settings.js |
| applyWrap | 559 | 5 | — | 0040-settings.js |
| applyTextSize | 568 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 584 | 5 | refitT | 0040-settings.js |
| setTextFactor | 591 | 8 | — | 0040-settings.js |
| saveSettings | 630 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 651 | 4 | — | 0050-number-format.js |
| localeFormat | 658 | 11 | — | 0050-number-format.js |
| groupLike | 676 | 14 | — | 0050-number-format.js |
| applyNumFmt | 691 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 710 | 13 | — | 0050-number-format.js |
| isDigit | 723 | 1 | — | 0050-number-format.js |
| ungroupDots | 729 | 4 | — | 0050-number-format.js |
| toInternal | 733 | 10 | — | 0050-number-format.js |
| toDisplay | 744 | 8 | — | 0050-number-format.js |
| mathSource | 755 | 13 | — | 0050-number-format.js |
| commaMath | 769 | 17 | — | 0050-number-format.js |
| decSign | 787 | 1 | — | 0050-number-format.js |
| formatProblem | 789 | 14 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 816 | 8 | — | 0060-pro.js |
| proOffered | 824 | 1 | — | 0060-pro.js |
| hasPro | 825 | 1 | — | 0060-pro.js |
| proGate | 896 | 6 | — | 0060-pro.js |
| maxPrecision | 902 | 1 | — | 0060-pro.js |
| try3dLeft | 912 | 4 | — | 0060-pro.js |
| can3d | 916 | 1 | — | 0060-pro.js |
| TRY3D_LINE | 918 | 1 | — | 0060-pro.js |
| may3d | 920 | 1 | — | 0060-pro.js |
| open3dOk | 922 | 6 | — | 0060-pro.js |
| startTry3d | 928 | 6 | — | 0060-pro.js |
| endTry3d | 935 | 7 | — | 0060-pro.js |
| showTry3d | 942 | 1 | — | 0060-pro.js |
| trycadLeft | 947 | 1 | — | 0060-pro.js |
| trycadMark | 951 | 1 | — | 0060-pro.js |
| trycadWasOn | 952 | 1 | — | 0060-pro.js |
| cadOk | 953 | 12 | — | 0060-pro.js |
| endTrycad | 965 | 6 | — | 0060-pro.js |
| left3d | 973 | 6 | — | 0060-pro.js |
| reviewApi | 1003 | 4 | — | 0060-pro.js |
| reviewRec | 1007 | 1 | — | 0060-pro.js |
| installTime | 1015 | 6 | — | 0060-pro.js |
| reviewWhy | 1022 | 17 | — | 0060-pro.js |
| reviewMoment | 1040 | 6 | — | 0060-pro.js |
| askReview | 1046 | 6 | — | 0060-pro.js |
| reviewNote | 1052 | 1 | — | 0060-pro.js |
| noteUse | 1058 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1063 | 8 | — | 0060-pro.js |
| reviewDone | 1072 | 7 | — | 0060-pro.js |
| decimalsOnly | 1086 | 1 | — | 0060-pro.js |
| optsFor | 1087 | 4 | — | 0060-pro.js |
| addNotes | 1094 | 4 | — | 0060-pro.js |
| exactBeside | 1101 | 4 | — | 0060-pro.js |
| plainerForms | 1105 | 16 | — | 0060-pro.js |
| engineOpts | 1121 | 7 | — | 0060-pro.js |
| timeLimit | 1131 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1151 | 14 | — | 0070-history.js |
| histLineCheck | 1186 | 1 | — | 0070-history.js |
| numberLines | 1199 | 6 | histNo | 0070-history.js |
| ansSkip | 1213 | 1 | — | 0070-history.js |
| setAnsNos | 1222 | 4 | ansNos | 0070-history.js |
| ansOf | 1228 | 13 | — | 0070-history.js |
| ansFollowHistory | 1243 | 12 | — | 0070-history.js |
| ansNowIndex | 1256 | 6 | — | 0070-history.js |
| saveHistoryNow | 1269 | 1 | — | 0070-history.js |
| trimHistory | 1272 | 6 | — | 0070-history.js |
| clip | 1284 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1333 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1339 | 1 | — | 0080-elements-1.js |
| histUser | 1340 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1341 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1367 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1382 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1393 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1415 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1421 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1440 | 1 | — | 0080-elements-1.js |
| pinchApply | 1443 | 9 | — | 0080-elements-1.js |
| freezeLong | 1456 | 9 | — | 0080-elements-1.js |
| thawLong | 1465 | 1 | — | 0080-elements-1.js |
| bindPinch | 1466 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1574 | 1 | — | 0080-elements-1.js |
| makeKey | 1613 | 43 | — | 0080-elements-1.js |
| bindPress | 1659 | 26 | — | 0080-elements-1.js |
| openVarPop | 1688 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1702 | 1 | — | 0080-elements-1.js |
| buildKeypad | 1707 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 1755 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 1778 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 1779 | 12 | — | 0080-elements-1.js |
| foldKeys | 1798 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 1814 | 35 | — | 0080-elements-1.js |
| setPage | 1849 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 1862 | 13 | — | 0080-elements-1.js |
| updateToolbar | 1875 | 9 | — | 0080-elements-1.js |
| progOn | 1895 | 1 | — | 0080-elements-1.js |
| progDigitOk | 1896 | 4 | — | 0080-elements-1.js |
| progType | 1901 | 7 | — | 0080-elements-1.js |
| progInt | 1909 | 5 | — | 0080-elements-1.js |
| progParts | 1914 | 11 | — | 0080-elements-1.js |
| progBand | 1926 | 10 | progEl | 0080-elements-1.js |
| progSave | 1936 | 1 | — | 0080-elements-1.js |
| rpnClean | 1952 | 9 | — | 0080-elements-1.js |
| rpnItem | 1962 | 8 | — | 0080-elements-1.js |
| rpnLine | 1971 | 1 | — | 0080-elements-1.js |
| rpnFill | 1973 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 1980 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 1987 | 1 | — | 0080-elements-1.js |
| rpnSave | 1989 | 1 | — | 0080-elements-1.js |
| rpnSnap | 1990 | 1 | — | 0080-elements-1.js |
| rpnKey | 1994 | 7 | — | 0080-elements-1.js |
| rpnArg | 2004 | 14 | — | 0080-elements-1.js |
| rpnWork | 2021 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2031 | 1 | — | 0080-elements-1.js |
| rpnTake | 2032 | 15 | — | 0080-elements-1.js |
| rpnOp | 2047 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2072 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2083 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2094 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2100 | 7 | — | 0080-elements-1.js |
| rpnShown | 2111 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2124 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2155 | 6 | — | 0080-elements-1.js |
| progRefresh | 2162 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2167 | 37 | progSeq | 0080-elements-1.js |
| offerUndo | 2213 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2218 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2236 | 8 | — | 0080-elements-1.js |
| tgt | 2248 | 1 | — | 0080-elements-1.js |
| targetChanged | 2249 | 1 | — | 0080-elements-1.js |
| boxSelected | 2251 | 1 | — | 0080-elements-1.js |
| insert | 2252 | 32 | — | 0080-elements-1.js |
| naturalKey | 2289 | 17 | — | 0080-elements-1.js |
| naturalMove | 2308 | 11 | — | 0080-elements-1.js |
| mlOn | 2326 | 1 | — | 0080-elements-1.js |
| mlLoad | 2327 | 10 | — | 0080-elements-1.js |
| mlSetup | 2338 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2367 | 1 | — | 0080-elements-1.js |
| mlFromField | 2370 | 12 | — | 0080-elements-1.js |
| mlChanged | 2383 | 12 | — | 0080-elements-1.js |
| mlTidy | 2398 | 5 | — | 0080-elements-1.js |
| mlWords | 2404 | 5 | — | 0080-elements-1.js |
| mlTeX | 2414 | 15 | — | 0080-elements-1.js |
| mlInsert | 2430 | 11 | — | 0080-elements-1.js |
| mlAction | 2442 | 9 | — | 0080-elements-1.js |
| action | 2451 | 86 | — | 0080-elements-1.js |
| toggleKeyboard | 2538 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2651 | 14 | — | 0080-elements-1.js |
| autosize | 2665 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2687 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2694 | 15 | — | 0080-elements-1.js |
| revealX | 2709 | 15 | — | 0080-elements-1.js |
| focusExpr | 2724 | 10 | — | 0080-elements-1.js |
| normalizeJa | 2738 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 2745 | 5 | — | 0090-elements-2.js |
| normalizeField | 2750 | 7 | — | 0090-elements-2.js |
| noteField | 2767 | 9 | — | 0090-elements-2.js |
| stepField | 2776 | 13 | — | 0090-elements-2.js |
| syncTyping | 2791 | 1 | — | 0090-elements-2.js |
| exprChanged | 2792 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 2813 | 1 | — | 0090-elements-2.js |
| updateMathView | 2817 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 2847 | 8 | — | 0090-elements-2.js |
| mathMarks | 2858 | 9 | — | 0090-elements-2.js |
| naturalSource | 2870 | 8 | — | 0090-elements-2.js |
| revealAt | 2878 | 10 | — | 0090-elements-2.js |
| revealIn | 2889 | 5 | — | 0090-elements-2.js |
| inputNotes | 2923 | 72 | — | 0090-elements-2.js |
| withNotes | 2996 | 10 | — | 0090-elements-2.js |
| previewFor | 3008 | 26 | — | 0090-elements-2.js |
| runPreview | 3034 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3072 | 16 | — | 0090-elements-2.js |
| shownText | 3089 | 6 | — | 0090-elements-2.js |
| displayResult | 3095 | 6 | — | 0090-elements-2.js |
| copyResultText | 3103 | 5 | — | 0090-elements-2.js |
| latexOf | 3111 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3145 | 20 | — | 0090-elements-2.js |
| ungroupText | 3167 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3173 | 4 | — | 0090-elements-2.js |
| resultText | 3177 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3188 | 40 | — | 0090-elements-2.js |
| supText | 3241 | 1 | — | 0090-elements-2.js |
| topApprox | 3243 | 13 | — | 0090-elements-2.js |
| resultLines | 3257 | 7 | — | 0090-elements-2.js |
| hasUnits | 3265 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3270 | 7 | — | 0090-elements-2.js |
| numberNodes | 3280 | 41 | — | 0090-elements-2.js |
| plainInto | 3322 | 13 | — | 0090-elements-2.js |
| groupText | 3341 | 14 | — | 0090-elements-2.js |
| mathWords | 3359 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3423 | 8 | — | 0090-elements-2.js |
| mjLoad | 3437 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3457 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3494 | 7 | — | 0090-elements-2.js |
| showResult | 3501 | 20 | — | 0090-elements-2.js |
| fitLines | 3523 | 27 | — | 0090-elements-2.js |
| mathResult | 3556 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3691 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3692 | 6 | — | 0090-elements-2.js |
| endsOpen | 3699 | 1 | — | 0090-elements-2.js |
| localMessage | 3700 | 11 | — | 0090-elements-2.js |
| sayable | 3719 | 1 | — | 0090-elements-2.js |
| POLE | 3720 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 3721 | 1 | — | 0090-elements-2.js |
| typedCall | 3723 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 3734 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 3747 | 1 | — | 0100-giac-1.js |
| casKind | 3748 | 15 | — | 0100-giac-1.js |
| casRuleForm | 3767 | 11 | — | 0100-giac-1.js |
| casUnsolved | 3779 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 3789 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 3799 | 10 | — | 0100-giac-1.js |
| casHint | 3811 | 13 | — | 0100-giac-1.js |
| casLoad | 3827 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 3831 | 9 | — | 0100-giac-1.js |
| casFailText | 3842 | 1 | — | 0100-giac-1.js |
| casPlain | 3849 | 1 | — | 0100-giac-1.js |
| casShownPlain | 3850 | 1 | — | 0100-giac-1.js |
| casPlainReply | 3855 | 6 | — | 0100-giac-1.js |
| casSame | 3862 | 5 | — | 0100-giac-1.js |
| casNum | 3883 | 6 | — | 0100-giac-1.js |
| casClose | 3891 | 5 | — | 0100-giac-1.js |
| ckVerdict | 3896 | 1 | — | 0100-giac-1.js |
| listOf | 3897 | 1 | — | 0100-giac-1.js |
| casCheck | 3898 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4006 | 5 | — | 0100-giac-1.js |
| casDefinite | 4016 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4068 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4100 | 23 | — | 0100-giac-1.js |
| topSplit | 4124 | 9 | — | 0100-giac-1.js |
| casAngled | 4139 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4145 | 12 | — | 0100-giac-1.js |
| casTry | 4157 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4292 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4311 | 63 | — | 0100-giac-1.js |
| topArgs | 4375 | 10 | — | 0100-giac-1.js |
| engineForm | 4389 | 75 | — | 0100-giac-1.js |
| exactAgain | 4475 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4486 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4523 | 15 | — | 0100-giac-1.js |
| quantityName | 4538 | 1 | — | 0100-giac-1.js |
| dimText | 4540 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4552 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4557 | 25 | — | 0100-giac-1.js |
| showPreview | 4590 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4602 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4603 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4604 | 32 | — | 0100-giac-1.js |
| inchHint | 4639 | 7 | — | 0100-giac-1.js |
| inchNote | 4646 | 11 | — | 0100-giac-1.js |
| cutMessage | 4658 | 6 | — | 0100-giac-1.js |
| commit | 4677 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 4689 | 233 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 4937 | 1 | — | 0100-giac-1.js |
| keptStale | 4938 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 4940 | 1 | — | 0100-giac-1.js |
| flashRecorded | 4944 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 4951 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 4995 | 19 | — | 0100-giac-1.js |
| releaseKept | 5016 | 31 | kept | 0100-giac-1.js |
| keptCut | 5052 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5100 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5121 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5131 | 16 | — | 0100-giac-1.js |
| definitionMade | 5147 | 27 | — | 0100-giac-1.js |
| setInput | 5175 | 8 | — | 0100-giac-1.js |
| ansResolved | 5189 | 13 | — | 0110-giac-2.js |
| ansAgain | 5207 | 22 | ansLater | 0110-giac-2.js |
| announce | 5252 | 7 | — | 0110-giac-2.js |
| formBoxes | 5285 | 1 | — | 0110-giac-2.js |
| cfRow | 5287 | 1 | — | 0110-giac-2.js |
| cfCol | 5288 | 1 | — | 0110-giac-2.js |
| cfOp | 5289 | 1 | — | 0110-giac-2.js |
| cfBig | 5290 | 1 | — | 0110-giac-2.js |
| cfT | 5291 | 1 | — | 0110-giac-2.js |
| cfLbl | 5292 | 1 | — | 0110-giac-2.js |
| textWidth | 5392 | 1 | — | 0110-giac-2.js |
| cfTeX | 5394 | 1 | — | 0110-giac-2.js |
| renderTeX | 5395 | 4 | — | 0110-giac-2.js |
| scanBox | 5403 | 11 | — | 0110-giac-2.js |
| boxText | 5415 | 5 | — | 0110-giac-2.js |
| isName | 5420 | 1 | — | 0110-giac-2.js |
| asUnknown | 5423 | 5 | — | 0110-giac-2.js |
| formUnknown | 5431 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5433 | 9 | — | 0110-giac-2.js |
| formVar | 5443 | 5 | — | 0110-giac-2.js |
| formValue | 5448 | 10 | — | 0110-giac-2.js |
| eqNames | 5459 | 4 | — | 0110-giac-2.js |
| countEq | 5463 | 1 | — | 0110-giac-2.js |
| formProblems | 5465 | 36 | — | 0110-giac-2.js |
| formMissing | 5502 | 9 | — | 0110-giac-2.js |
| openForm | 5512 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5633 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 5695 | 24 | — | 0110-giac-2.js |
| matrixLayout | 5719 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 5769 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 5773 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 5808 | 7 | — | 0110-giac-2.js |
| showCellPos | 5815 | 5 | — | 0110-giac-2.js |
| matrixExpr | 5820 | 26 | — | 0110-giac-2.js |
| equationsLayout | 5848 | 10 | — | 0110-giac-2.js |
| saveEqCells | 5858 | 1 | — | 0110-giac-2.js |
| buildEquations | 5859 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 5893 | 2 | — | 0110-giac-2.js |
| removeEquation | 5895 | 10 | — | 0110-giac-2.js |
| eqVarNames | 5906 | 6 | — | 0110-giac-2.js |
| eqSide | 5913 | 5 | — | 0110-giac-2.js |
| solveExpr | 5918 | 13 | — | 0110-giac-2.js |
| matrixProblem | 5932 | 4 | — | 0110-giac-2.js |
| closeForm | 5936 | 11 | editTarget | 0110-giac-2.js |
| formNext | 5948 | 4 | — | 0110-giac-2.js |
| focusBox | 5955 | 8 | editTarget | 0110-giac-2.js |
| formMove | 5964 | 11 | — | 0110-giac-2.js |
| formEnter | 5978 | 17 | — | 0110-giac-2.js |
| formChanged | 5995 | 63 | — | 0110-giac-2.js |
| revealResult | 6062 | 14 | — | 0110-giac-2.js |
| formInsert | 6077 | 17 | — | 0110-giac-2.js |
| formCalculate | 6094 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6119 | 8 | — | 0110-giac-2.js |
| formRestore | 6127 | 8 | — | 0110-giac-2.js |
| formRemember | 6136 | 19 | — | 0110-giac-2.js |
| keepDraft | 6158 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6163 | 5 | — | 0110-giac-2.js |
| formStep | 6169 | 14 | — | 0110-giac-2.js |
| formClear | 6183 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6194 | 23 | — | 0110-giac-2.js |
| matrixCells | 6218 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6228 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6241 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6258 | 6 | — | 0110-giac-2.js |
| pasteValue | 6266 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6274 | 10 | — | 0110-giac-2.js |
| pastedValues | 6285 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6296 | 48 | — | 0110-giac-2.js |
| pastedExpr | 6351 | 8 | — | 0110-giac-2.js |
| pasteToHistory | 6359 | 26 | — | 0110-giac-2.js |
| undoPasteToHistory | 6385 | 27 | — | 0110-giac-2.js |
| parseBlock | 6412 | 17 | — | 0110-giac-2.js |
| formPaste | 6429 | 42 | — | 0110-giac-2.js |
| splitTop | 6473 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6484 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6527 | 8 | — | 0110-giac-2.js |
| hasX | 6541 | 1 | — | 0110-giac-2.js |
| hasVar | 6542 | 1 | — | 0110-giac-2.js |
| r6 | 6543 | 1 | — | 0110-giac-2.js |
| eqVars | 6544 | 4 | — | 0110-giac-2.js |
| formGraphable | 6548 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6568 | 11 | — | 0110-giac-2.js |
| around | 6579 | 1 | — | 0110-giac-2.js |
| pairText | 6580 | 1 | — | 0110-giac-2.js |
| formGraph | 6581 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 6665 | 11 | — | 0120-giac-3.js |
| plotSystem | 6677 | 15 | — | 0120-giac-3.js |
| matrixRows | 6703 | 15 | — | 0120-giac-3.js |
| graphRoute | 6718 | 32 | — | 0120-giac-3.js |
| graphOf | 6750 | 23 | — | 0120-giac-3.js |
| graphLabel | 6774 | 2 | — | 0120-giac-3.js |
| plottable | 6781 | 3 | — | 0120-giac-3.js |
| updateNextBox | 6790 | 1 | — | 0120-giac-3.js |
| beforeClose | 6792 | 4 | — | 0120-giac-3.js |
| selectBox | 6798 | 17 | — | 0120-giac-3.js |
| firstPart | 6817 | 5 | — | 0120-giac-3.js |
| lineRefs | 6829 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 6830 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 6852 | 16 | — | 0120-giac-3.js |
| insertText | 6871 | 7 | — | 0120-giac-3.js |
| wrapValue | 6878 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 6892 | 7 | — | 0120-giac-3.js |
| roundHowText | 6900 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 6906 | 20 | — | 0120-giac-3.js |
| approxDecimal | 6931 | 4 | — | 0120-giac-3.js |
| halfUlp | 6936 | 5 | — | 0120-giac-3.js |
| applyUnc | 6943 | 9 | — | 0120-giac-3.js |
| settlePM | 6956 | 1 | — | 0120-giac-3.js |
| settleUnc | 6961 | 14 | — | 0120-giac-3.js |
| pmRight | 6993 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 6994 | 1 | — | 0120-giac-3.js |
| lossKind | 6995 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7010 | 1 | — | 0120-giac-3.js |
| lossFound | 7013 | 17 | — | 0120-giac-3.js |
| settleLoss | 7032 | 31 | — | 0120-giac-3.js |
| lossPreview | 7065 | 6 | — | 0120-giac-3.js |
| decParts | 7072 | 6 | — | 0120-giac-3.js |
| sigDigits | 7079 | 1 | — | 0120-giac-3.js |
| roundSig | 7081 | 12 | — | 0120-giac-3.js |
| decAgree | 7094 | 7 | — | 0120-giac-3.js |
| curPrecision | 7102 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7106 | 1 | — | 0120-giac-3.js |
| ansBack | 7122 | 10 | ansLater | 0120-giac-3.js |
| hpGet | 7136 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7138 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7142 | 5 | — | 0120-giac-3.js |
| refApprox | 7148 | 10 | — | 0120-giac-3.js |
| refineRefs | 7162 | 19 | — | 0120-giac-3.js |
| endsWithValue | 7193 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7205 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7211 | 4 | — | 0120-giac-3.js |
| insertResult | 7216 | 32 | tapRef | 0120-giac-3.js |
| addTapMark | 7250 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7259 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7261 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7267 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7268 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7276 | 1 | — | 0120-giac-3.js |
| renderHistory | 7284 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7323 | 4 | — | 0120-giac-3.js |
| drawOlder | 7327 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7342 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7346 | 12 | — | 0120-giac-3.js |
| historyItem | 7359 | 52 | — | 0120-giac-3.js |
| fitResultBox | 7413 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7439 | 16 | — | 0120-giac-3.js |
| oneItems | 7460 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7461 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7462 | 11 | — | 0120-giac-3.js |
| oneLines | 7473 | 14 | — | 0120-giac-3.js |
| edgeFade | 7489 | 6 | — | 0120-giac-3.js |
| fadeSel | 7499 | 1 | — | 0120-giac-3.js |
| fadesIn | 7500 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7513 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7522 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7548 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 7599 | 1 | — | 0120-giac-3.js |
| lineFsApply | 7600 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 7608 | 32 | sheetResolve | 0120-giac-3.js |
| historyMenu | 7640 | 89 | — | 0120-giac-3.js |
| functionOfX | 7732 | 8 | — | 0120-giac-3.js |
| outerParens | 7741 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 7760 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 7819 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 7829 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 7839 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 7852 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 7856 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 7868 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 7879 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 7882 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 7902 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 7908 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 7909 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 7916 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 7943 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 7963 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8073 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8115 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8304 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8369 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8401 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8421 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9533 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9545 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 9568 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 9571 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 9575 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 9592 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 9593 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 9605 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 9616 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 9678 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 9717 | 112 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 9830 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 9872 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 9879 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 9880 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 9893 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 9894 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 9895 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 9901 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 9927 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 9935 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10001 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10043 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10052 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10061 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10070 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10080 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10094 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10110 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10115 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10127 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10128 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10129 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10130 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10134 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10137 | 7 | — | 0150-a-line-of-the.js |
| ansIdx | 10145 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10146 | 9 | — | 0150-a-line-of-the.js |
| snapEntry | 10158 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10159 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10161 | 26 | — | 0150-a-line-of-the.js |
| editDependents | 10189 | 12 | — | 0150-a-line-of-the.js |
| isAnsNow | 10204 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10205 | 10 | — | 0150-a-line-of-the.js |
| redrawEntries | 10215 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10228 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10262 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10274 | 91 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10366 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10375 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10392 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10401 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10422 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10428 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10449 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10455 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10465 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 10480 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 10512 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 10517 | 36 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 10554 | 9 | undoText | 0150-a-line-of-the.js |
| panel | 10567 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 10611 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 10678 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 10686 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 10706 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 10711 | 14 | — | 0160-examples.js |
| runStarter | 10725 | 6 | nextOpts | 0160-examples.js |
| useExample | 10873 | 5 | — | 0160-examples.js |
| openExamples | 10878 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 10912 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 10947 | 7 | — | 0170-catalogs.js |
| catName | 10991 | 1 | — | 0170-catalogs.js |
| openCatalog | 11126 | 73 | — | 0170-catalogs.js |
| catalogRow | 11199 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11232 | 11 | — | 0170-catalogs.js |
| useItem | 11243 | 5 | — | 0170-catalogs.js |
| unitText | 11285 | 5 | — | 0170-catalogs.js |
| loadSugData | 11290 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11297 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11325 | 11 | — | 0170-catalogs.js |
| lookupUnit | 11336 | 15 | — | 0170-catalogs.js |
| unitsIn | 11353 | 14 | — | 0170-catalogs.js |
| unitNote | 11367 | 1 | — | 0170-catalogs.js |
| conversionChips | 11369 | 13 | — | 0170-catalogs.js |
| nameChips | 11384 | 38 | — | 0170-catalogs.js |
| unitCategory | 11423 | 4 | — | 0170-catalogs.js |
| showSuggest | 11427 | 11 | — | 0170-catalogs.js |
| applySuggest | 11439 | 15 | — | 0170-catalogs.js |
| ARG_WORDS | 11459 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 11499 | 62 | — | 0170-catalogs.js |
| argContext | 11566 | 18 | — | 0170-catalogs.js |
| updateArgHint | 11584 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 11619 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 11647 | 1 | — | 0180-plot.js |
| topParts | 11649 | 12 | — | 0180-plot.js |
| topEquals | 11662 | 9 | — | 0180-plot.js |
| lineItems | 11673 | 28 | — | 0180-plot.js |
| equal2dKey | 11705 | 1 | — | 0180-plot.js |
| equal2dFor | 11706 | 9 | — | 0180-plot.js |
| plotItems | 11715 | 7 | — | 0180-plot.js |
| boxKind | 11723 | 1 | — | 0180-plot.js |
| tRange | 11725 | 1 | — | 0180-plot.js |
| sampleCurve | 11727 | 27 | — | 0180-plot.js |
| marchCells | 11756 | 48 | — | 0180-plot.js |
| gridAxis | 11804 | 1 | — | 0180-plot.js |
| computeImplicit | 11806 | 45 | — | 0180-plot.js |
| implicitWindow | 11852 | 8 | — | 0180-plot.js |
| shownExpr | 11863 | 1 | — | 0180-plot.js |
| setItems | 11864 | 25 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 11901 | 1 | — | 0190-sliders.js |
| sliderLetters | 11903 | 13 | — | 0190-sliders.js |
| withSliders | 11917 | 4 | — | 0190-sliders.js |
| sliderOf | 11924 | 9 | — | 0190-sliders.js |
| sliderSet | 11933 | 5 | — | 0190-sliders.js |
| sliderNum | 11939 | 5 | — | 0190-sliders.js |
| sliderValues | 11944 | 5 | — | 0190-sliders.js |
| sliderShown | 11949 | 1 | — | 0190-sliders.js |
| sliderBox | 11952 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12078 | 22 | — | 0190-sliders.js |
| sliderGif | 12102 | 39 | — | 0190-sliders.js |
| frameWithBand | 12142 | 12 | — | 0190-sliders.js |
| closedCurve | 12156 | 6 | — | 0190-sliders.js |
| selfCrossings | 12168 | 35 | — | 0190-sliders.js |
| crossesItself | 12203 | 38 | — | 0190-sliders.js |
| overlapShare | 12244 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12280 | 1 | — | 0190-sliders.js |
| curveValue | 12281 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12295 | 23 | — | 0190-sliders.js |
| computeCurves | 12318 | 9 | — | 0190-sliders.js |
| curvesBox | 12328 | 8 | — | 0190-sliders.js |
| drawCurves | 12336 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12356 | 10 | — | 0190-sliders.js |
| openPlot | 12366 | 174 | — | 0190-sliders.js |
| openPlotWith | 12548 | 30 | — | 0190-sliders.js |
| askEngine | 12584 | 4 | — | 0190-sliders.js |
| numValue | 12592 | 4 | — | 0190-sliders.js |
| exactText | 12597 | 4 | — | 0190-sliders.js |
| applyPending | 12602 | 35 | — | 0190-sliders.js |
| compute | 12637 | 84 | — | 0190-sliders.js |
| autoView | 12721 | 50 | — | 0190-sliders.js |
| ctlRoom | 12772 | 4 | — | 0190-sliders.js |
| withoutRoom | 12777 | 5 | — | 0190-sliders.js |
| gifRoom | 12783 | 5 | — | 0190-sliders.js |
| niceStep | 12788 | 6 | — | 0190-sliders.js |
| engineNum | 12795 | 3 | — | 0190-sliders.js |
| fmt | 12799 | 7 | — | 0190-sliders.js |
| gridValues | 12808 | 8 | — | 0190-sliders.js |
| viewOk | 12817 | 4 | — | 0190-sliders.js |
| draw | 12821 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 12932 | 27 | — | 0190-sliders.js |
| shortValue | 12961 | 10 | — | 0190-sliders.js |
| zoom | 12971 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13002 | 134 | — | 0190-sliders.js |
| showPoint | 13136 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13162 | 42 | — | 0200-calculus-in-the-2d.js |
| measRound | 13208 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13209 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13214 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13230 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13234 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13235 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13250 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13276 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13283 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13298 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13339 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13343 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13344 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13346 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13355 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13366 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13377 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13388 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13412 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13425 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 13446 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 13453 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 13460 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 13479 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 13497 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 13499 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 13512 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 13539 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 13541 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 13546 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 13559 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 13567 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 13569 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 13588 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 13611 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 13617 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 13624 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 13643 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 13669 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 13681 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 13694 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 13701 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 13702 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 13704 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 13705 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 13711 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 13728 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 13755 | 61 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 13822 | 56 | — | 0230-area.js |
| syncAreaBox | 13879 | 8 | — | 0230-area.js |
| setAreaOpen | 13889 | 11 | — | 0230-area.js |
| revToggled | 13902 | 11 | — | 0230-area.js |
| revFailed | 13921 | 6 | — | 0230-area.js |
| revLit | 13927 | 1 | — | 0230-area.js |
| revTo3d | 13928 | 25 | — | 0230-area.js |
| revHint | 13955 | 5 | — | 0230-area.js |
| revReady | 13962 | 7 | — | 0230-area.js |
| buildShapes | 13973 | 27 | — | 0230-area.js |
| buildShapes2d | 14000 | 1 | — | 0230-area.js |
| drawShape2d | 14003 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14014 | 19 | — | 0230-area.js |
| areaG | 14033 | 1 | — | 0230-area.js |
| areaTyped | 14037 | 1 | — | 0230-area.js |
| areaPairChanged | 14038 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14105 | 16 | — | 0230-area.js |
| findCrossings | 14123 | 32 | — | 0230-area.js |
| niceNumber | 14157 | 14 | — | 0230-area.js |
| short | 14171 | 1 | — | 0230-area.js |
| numberPart | 14173 | 4 | — | 0230-area.js |
| splitRoots | 14178 | 8 | — | 0230-area.js |
| computeArea | 14189 | 9 | — | 0230-area.js |
| areaKey | 14199 | 4 | — | 0230-area.js |
| showAreaMode | 14203 | 7 | — | 0230-area.js |
| setAreaMode | 14210 | 11 | — | 0230-area.js |
| revealArea | 14222 | 9 | — | 0230-area.js |
| computeAreaOnly | 14232 | 72 | — | 0230-area.js |
| numberPartVec | 14304 | 1 | — | 0230-area.js |
| seriesY | 14307 | 11 | — | 0230-area.js |
| drawArea | 14318 | 88 | — | 0230-area.js |
| fmtK | 14407 | 5 | — | 0230-area.js |
| revState | 14413 | 4 | — | 0230-area.js |
| revUndoable | 14417 | 12 | — | 0230-area.js |
| revRestore | 14429 | 7 | — | 0230-area.js |
| revOpen | 14437 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 14456 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 14457 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 14459 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 14462 | 8 | — | 0240-solids-of-revolution.js |
| revAt | 14471 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 14474 | 8 | — | 0240-solids-of-revolution.js |
| revCuts | 14486 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 14520 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 14527 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 14535 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 14555 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 14565 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 14569 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 14624 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 14626 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 14764 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 14791 | 76 | — | 0240-solids-of-revolution.js |
| buildRevolution | 14870 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15012 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15044 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15057 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15073 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15074 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15076 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15088 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15101 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15108 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15112 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15123 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15329 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15346 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 15512 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 15530 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 15533 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 15557 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 15577 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 15584 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 15609 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 15622 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 15688 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 15801 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 15836 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 15849 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 15878 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 15900 | 1 | — | 0260-volume.js |
| shapeTo3d | 15902 | 7 | — | 0260-volume.js |
| buildVolume3d | 15909 | 141 | — | 0260-volume.js |
| volumeAuto | 16052 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16064 | 5 | — | 0260-volume.js |
| drawSphere | 16071 | 25 | — | 0260-volume.js |
| clearVolume | 16097 | 8 | — | 0260-volume.js |
| setVolumeShade | 16107 | 14 | — | 0260-volume.js |
| solidNow | 16129 | 7 | — | 0260-volume.js |
| showSolidValues | 16136 | 17 | — | 0260-volume.js |
| solidRefresh | 16154 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16159 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16166 | 30 | — | 0260-volume.js |
| volumeSetup | 16197 | 10 | — | 0260-volume.js |
| realRegion | 16217 | 9 | — | 0260-volume.js |
| findRealRegion | 16226 | 58 | — | 0260-volume.js |
| signChanges | 16285 | 9 | — | 0260-volume.js |
| polar | 16294 | 1 | — | 0260-volume.js |
| regionExpr | 16297 | 6 | — | 0260-volume.js |
| regionNumeric | 16305 | 10 | — | 0260-volume.js |
| regionDigits | 16316 | 1 | — | 0260-volume.js |
| regionExact | 16322 | 1 | — | 0260-volume.js |
| regionIntegral | 16325 | 9 | — | 0260-volume.js |
| aboutValue | 16335 | 1 | — | 0260-volume.js |
| computeVolume | 16338 | 32 | — | 0260-volume.js |
| encOffer | 16373 | 9 | — | 0260-volume.js |
| computeSurface | 16384 | 64 | — | 0260-volume.js |
| encD | 16471 | 1 | — | 0260-volume.js |
| encGrid | 16473 | 5 | — | 0260-volume.js |
| encParts | 16479 | 22 | — | 0260-volume.js |
| encEdge | 16503 | 14 | — | 0260-volume.js |
| nearSimples | 16518 | 12 | — | 0260-volume.js |
| nearSimple | 16530 | 1 | — | 0260-volume.js |
| shiftSq | 16532 | 1 | — | 0260-volume.js |
| encValues | 16534 | 1 | — | 0260-volume.js |
| encRound | 16536 | 39 | — | 0260-volume.js |
| encRect | 16577 | 33 | — | 0260-volume.js |
| encSum | 16612 | 28 | — | 0260-volume.js |
| encNumeric | 16642 | 6 | — | 0260-volume.js |
| encText | 16649 | 12 | — | 0260-volume.js |
| encExpr | 16663 | 13 | — | 0260-volume.js |
| encIntegral | 16678 | 20 | — | 0260-volume.js |
| encRegion | 16701 | 34 | — | 0260-volume.js |
| computeEnclosed | 16736 | 72 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 16825 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 16826 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 16840 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 16857 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 16859 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 16958 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17030 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17047 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17047 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17049 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17056 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17071 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17079 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17085 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17119 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17129 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17140 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17224 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17230 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17248 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17321 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17323 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17332 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17357 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17388 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 17454 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 17474 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 17487 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 17498 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 17499 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 17505 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 17555 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 17556 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 17562 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 17586 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 17595 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 17626 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 17633 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 17636 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 17643 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 17661 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 17665 | 13 | — | 0290-3d-plot-1.js |
| viridis | 17680 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 17685 | 1 | — | 0290-3d-plot-1.js |
| build3d | 17686 | 174 | — | 0290-3d-plot-1.js |
| zRange3d | 17861 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 17874 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 17924 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 17932 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 17948 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 17982 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18000 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18001 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18008 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18014 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18026 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18031 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18046 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18065 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18086 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18136 | 10 | — | 0290-3d-plot-1.js |
| labText | 18147 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18150 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18151 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18162 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18177 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18182 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18201 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18216 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18245 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18247 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18249 | 1 | — | 0290-3d-plot-1.js |
| digits | 18251 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18261 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18265 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18272 | 29 | — | 0290-3d-plot-1.js |
| digText | 18302 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18311 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18313 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18315 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18319 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18331 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18411 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 18420 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 18436 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 18443 | 161 | — | 0290-3d-plot-1.js |
| legend3d | 18607 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 18634 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 18663 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 18684 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 18696 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 18709 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 18722 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 18782 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 18785 | 12 | — | 0290-3d-plot-1.js |
| specRims | 18814 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 18892 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 18923 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 18965 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19011 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19018 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19024 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19033 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19038 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19044 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19045 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19046 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19050 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19051 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19052 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19060 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19112 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19136 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19193 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19223 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19254 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19278 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19285 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19340 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19347 | 177 | — | 0300-3d-plot-2.js |
| matLook | 19558 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 19577 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 19620 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 19623 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 19624 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 19626 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 19630 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 19636 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 19751 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 19799 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 19819 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 19954 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 19967 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20024 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20145 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20310 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20353 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 20553 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 20574 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 20576 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 20587 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 20606 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 20637 | 1 | — | 0310-3d-plot-3.js |
| pp | 20639 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 20642 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 20649 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 20659 | 5 | — | 0310-3d-plot-3.js |
| earClip | 20666 | 32 | — | 0310-3d-plot-3.js |
| revolve | 20704 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 20744 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 20752 | 5 | — | 0310-3d-plot-3.js |
| extrude | 20759 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 20789 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 20791 | 5 | — | 0310-3d-plot-3.js |
| headPts | 20798 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 20815 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 20829 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 20904 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21019 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21089 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21118 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21171 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21196 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21255 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21267 | 251 | — | 0310-3d-plot-3.js |
| modelData | 21519 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 21523 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22306 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22319 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22340 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22371 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 22591 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 22592 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 22594 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 22603 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 22604 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 22606 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 22609 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 22610 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 22616 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 22627 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 22628 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 22641 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 22674 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 22686 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 22706 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 22729 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 22753 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 22774 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 22789 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 22809 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 22834 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 22844 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 22867 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 22896 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 23417 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 23423 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 23425 | 16 | — | 0340-solid-from-a-profile.js |
| pfShape | 23442 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 23500 | 2 | — | 0340-solid-from-a-profile.js |
| pfDensity | 23503 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 23515 | 186 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 23708 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 23711 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 23714 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 23715 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 23716 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 23742 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 23749 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 23761 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 23770 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 23790 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 23813 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 23819 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 23823 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 23842 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 23880 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 23924 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 23958 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 23960 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 23961 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 23967 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 23969 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 23981 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 23994 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24006 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24017 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24036 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24049 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24071 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24078 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24090 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24095 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24140 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24168 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24183 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24220 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24288 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 24497 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 24518 | 14 | — | 0380-user-definitions.js |
| noteNames | 24533 | 10 | — | 0380-user-definitions.js |
| defineAgain | 24545 | 20 | — | 0380-user-definitions.js |
| openDefs | 24565 | 148 | — | 0380-user-definitions.js |
| updateVarsBtn | 24714 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 24722 | 15 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 24740 | 9 | — | 0390-exchange-rates.js |
| openRates | 24749 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 24783 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 24790 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 24801 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 24811 | 16 | — | 0400-history-search-selection.js |
| openHistSelect | 24846 | 15 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 24861 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 24872 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 24883 | 10 | selLast | 0400-history-search-selection.js |
| updateSelected | 24893 | 33 | selSeq | 0400-history-search-selection.js |
| answerNumber | 24929 | 12 | — | 0400-history-search-selection.js |
| valueNumber | 24942 | 5 | — | 0400-history-search-selection.js |
| numbersOf | 24949 | 12 | — | 0400-history-search-selection.js |
| selMore | 24961 | 29 | — | 0400-history-search-selection.js |
| numbersTo | 24991 | 5 | — | 0400-history-search-selection.js |
| copySelected | 24996 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25007 | 4 | — | 0400-history-search-selection.js |
| tableAnswer | 25011 | 10 | — | 0400-history-search-selection.js |
| tableExpr | 25024 | 5 | — | 0400-history-search-selection.js |
| copySelectedTable | 25029 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25054 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25079 | 12 | — | 0410-memory-keys.js |
| showMemory | 25091 | 4 | — | 0410-memory-keys.js |
| memOp | 25095 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statsWith | 25142 | 6 | — | 0420-what-is-new.js |
| NEWS | 25151 | 11 | — | 0420-what-is-new.js |
| tryTextbook | 25163 | 5 | — | 0420-what-is-new.js |
| closeNews | 25170 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25171 | 20 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 25206 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 25229 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 25230 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 25233 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 25244 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 25246 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 25275 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 25285 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 25290 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 25299 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 25349 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 25351 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 25367 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 25376 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 25384 | 9 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 25396 | 9 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 25411 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 25418 | 14 | — | 0430-display-digits-per-screen.js |
| seenExact | 25434 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 25437 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 25443 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 25452 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 25462 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 25473 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 25496 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 25517 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 25518 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 25532 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 25538 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 25544 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 25559 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtNum | 25659 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 25687 | 4 | — | 0440-everyday-calculations.js |
| decOf | 25696 | 3 | — | 0440-everyday-calculations.js |
| decShown | 25701 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 25706 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 25707 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 25708 | 7 | — | 0440-everyday-calculations.js |
| numBox | 25717 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 25722 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 25733 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 25740 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 25764 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 25767 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 25784 | 18 | — | 0440-everyday-calculations.js |
| exprNum | 25807 | 1 | — | 0440-everyday-calculations.js |
| exprIn | 25808 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 25813 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 25816 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 25819 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 25823 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 25834 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 25853 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26068 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 26086 | 1 | — | 0440-everyday-calculations.js |
| csvText | 26088 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 26096 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 26099 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 26108 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 26115 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 26122 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 26150 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 26151 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 26155 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 26167 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 26181 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 26243 | 25 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 26272 | 67 | — | 0440-everyday-calculations.js |
| splitExact | 26347 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 26360 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 26393 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 26456 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 26458 | 30 | — | 0440-everyday-calculations.js |
| investLine | 26494 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 26501 | 1 | — | 0445-everyday-calculations-2.js |
| money | 26503 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 26504 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 26505 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 26507 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 26508 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 26510 | 8 | — | 0445-everyday-calculations-2.js |
| countExact | 26522 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 26528 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 26531 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 26532 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 26536 | 52 | — | 0445-everyday-calculations-2.js |
| buyLine | 26590 | 9 | — | 0445-everyday-calculations-2.js |
| buyLines | 26599 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 26609 | 84 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 26699 | 66 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 26767 | 41 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 26810 | 68 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 26879 | 33 | — | 0445-everyday-calculations-2.js |
| fxRate | 26916 | 7 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 26923 | 50 | — | 0445-everyday-calculations-2.js |
| eraOf | 26977 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 26984 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 26986 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 27006 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 27007 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 27008 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 27010 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 27013 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 27014 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 27060 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 27075 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 27079 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 27085 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 27091 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 27137 | 1 | — | 0450-conversion.js |
| fuelFrom | 27138 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 27141 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 27160 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 27162 | 5 | — | 0460-statistics-1.js |
| statNum | 27168 | 12 | — | 0460-statistics-1.js |
| statNumAll | 27183 | 5 | — | 0460-statistics-1.js |
| statVal | 27192 | 4 | — | 0460-statistics-1.js |
| statPlain | 27203 | 16 | — | 0460-statistics-1.js |
| statTextTo | 27224 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 27236 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 27247 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 27260 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 27267 | 4 | — | 0460-statistics-1.js |
| statMedian | 27277 | 1 | — | 0460-statistics-1.js |
| statSum | 27281 | 5 | — | 0460-statistics-1.js |
| statOne | 27287 | 17 | — | 0460-statistics-1.js |
| allSame | 27307 | 1 | — | 0460-statistics-1.js |
| statLine | 27310 | 17 | — | 0460-statistics-1.js |
| statR2 | 27329 | 10 | — | 0460-statistics-1.js |
| statModels | 27340 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 27459 | 5 | — | 0460-statistics-1.js |
| noteExpand | 27469 | 14 | — | 0460-statistics-1.js |
| slipKey | 27511 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 27513 | 155 | — | 0460-statistics-1.js |
| importDecode | 27683 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 27700 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 27721 | 7 | — | 0460-statistics-1.js |
| importParse | 27729 | 33 | — | 0460-statistics-1.js |
| importFailText | 27762 | 9 | — | 0460-statistics-1.js |
| messageSheet | 27773 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 27788 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 27863 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 27888 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 27894 | 2 | — | 0460-statistics-1.js |
| noteWord | 27897 | 1 | — | 0460-statistics-1.js |
| noteUses | 27899 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 27908 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 28559 | 9 | — | 0460-statistics-1.js |
| DISTS | 28569 | 7 | — | 0460-statistics-1.js |
| distCheck | 28578 | 7 | — | 0460-statistics-1.js |
| distPdf | 28586 | 14 | — | 0460-statistics-1.js |
| distMoments | 28601 | 7 | — | 0470-statistics-2.js |
| distRange | 28608 | 8 | — | 0470-statistics-2.js |
| distExpr | 28619 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 28636 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 28679 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 28707 | 15 | — | 0470-statistics-2.js |
| niceTicks | 28723 | 8 | — | 0470-statistics-2.js |
| tickNum | 28731 | 1 | — | 0470-statistics-2.js |
| binStep | 28735 | 10 | — | 0470-statistics-2.js |
| statPoly | 28746 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 28767 | 1 | — | 0470-statistics-2.js |
| fitLocked | 28769 | 1 | — | 0470-statistics-2.js |
| openStatsTool | 28770 | 695 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 29465 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 29828 | 1 | — | 0480-tools-1.js |
| toolMatches | 29829 | 6 | — | 0480-tools-1.js |
| toolTexts | 29840 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 29853 | 1 | — | 0480-tools-1.js |
| loadIT0 | 29862 | 4 | — | 0480-tools-1.js |
| toolMoment | 29871 | 1 | — | 0480-tools-1.js |
| toolCopy | 29872 | 1 | — | 0480-tools-1.js |
| toolKeep | 29873 | 1 | — | 0480-tools-1.js |
| toolMemo | 29875 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 29876 | 1 | — | 0480-tools-1.js |
| itApi | 29877 | 8 | — | 0480-tools-1.js |
| loadCAD | 29886 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 29892 | 4 | — | 0480-tools-1.js |
| cadApi | 29896 | 12 | — | 0480-tools-1.js |
| openCAD | 29908 | 4 | — | 0480-tools-1.js |
| pickCad | 29914 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 29939 | 8 | — | 0480-tools-1.js |
| cadArrived | 29947 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 29974 | 1 | — | 0480-tools-1.js |
| loadAR0 | 29977 | 4 | — | 0480-tools-1.js |
| arApi | 29983 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 29990 | 3 | — | 0480-tools-1.js |
| loadTech | 29996 | 4 | — | 0480-tools-1.js |
| jsonOf | 30000 | 1 | — | 0480-tools-1.js |
| techApi | 30001 | 23 | — | 0480-tools-1.js |
| openTech | 30024 | 3 | — | 0480-tools-1.js |
| addToolLine | 30029 | 11 | histPinned | 0480-tools-1.js |
| openToolLine | 30040 | 1 | — | 0480-tools-1.js |
| itKindOf | 30045 | 10 | — | 0480-tools-1.js |
| itWork | 30055 | 4 | — | 0480-tools-1.js |
| itPreview | 30060 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 30068 | 6 | — | 0480-tools-1.js |
| updateItBand | 30077 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 30093 | 3 | — | 0480-tools-1.js |
| useTool | 30096 | 11 | — | 0480-tools-1.js |
| toolRow | 30107 | 5 | — | 0480-tools-1.js |
| openTools | 30112 | 34 | — | 0480-tools-1.js |
| PH_CATS | 30155 | 2 | — | 0480-tools-1.js |
| PV | 30158 | 23 | — | 0480-tools-1.js |
| PHYS | 30183 | 144 | — | 0480-tools-1.js |
| sigDigits | 30328 | 8 | — | 0480-tools-1.js |
| sigRound | 30338 | 13 | — | 0480-tools-1.js |
| unitShow | 30352 | 1 | — | 0480-tools-1.js |
| supNum | 30353 | 1 | — | 0480-tools-1.js |
| unitDim | 30356 | 8 | — | 0480-tools-1.js |
| physValue | 30366 | 11 | — | 0480-tools-1.js |
| physParse | 30378 | 6 | — | 0480-tools-1.js |
| physSolve | 30385 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 30425 | 185 | — | 0480-tools-1.js |
| PR_UNITS | 30618 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 30619 | 1 | — | 0480-tools-1.js |
| prRng | 30622 | 5 | — | 0480-tools-1.js |
| prGcd | 30627 | 1 | — | 0480-tools-1.js |
| prQ | 30628 | 1 | — | 0480-tools-1.js |
| prQtext | 30629 | 1 | — | 0480-tools-1.js |
| prPoly | 30632 | 9 | — | 0480-tools-1.js |
| prMake | 30642 | 75 | — | 0480-tools-1.js |
| prSteps | 30718 | 1 | — | 0480-tools-1.js |
| prAsk | 30719 | 6 | — | 0480-tools-1.js |
| prAnswer | 30726 | 8 | — | 0480-tools-1.js |
| prParts | 30735 | 7 | — | 0480-tools-1.js |
| prJudge | 30743 | 23 | — | 0480-tools-1.js |
| prHint | 30767 | 11 | — | 0480-tools-1.js |
| prRedo | 30778 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 30779 | 1 | — | 0480-tools-1.js |
| prRedoDel | 30780 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 30784 | 2 | — | 0480-tools-1.js |
| prIsIT | 30786 | 1 | — | 0480-tools-1.js |
| prSub | 30787 | 1 | — | 0480-tools-1.js |
| prGroup4 | 30788 | 1 | — | 0480-tools-1.js |
| prMakeIT | 30789 | 76 | — | 0480-tools-1.js |
| prAskIT | 30865 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 30891 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 30903 | 18 | — | 0480-tools-1.js |
| prHintIT | 30922 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 30950 | 32 | — | 0480-tools-1.js |
| itGoName | 31098 | 6 | — | 0490-tools-2.js |
| itGo | 31104 | 4 | — | 0490-tools-2.js |
| itIndexInto | 31109 | 23 | — | 0490-tools-2.js |
| openITIndex | 31132 | 12 | — | 0490-tools-2.js |
| prPrintPage | 31146 | 13 | — | 0490-tools-2.js |
| prPrint | 31159 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 31169 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 31279 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 31363 | 1 | — | 0490-tools-2.js |
| cardOf | 31372 | 1 | — | 0490-tools-2.js |
| levelName | 31373 | 1 | — | 0490-tools-2.js |
| openLearn | 31374 | 29 | — | 0490-tools-2.js |
| cardGraph | 31404 | 34 | — | 0490-tools-2.js |
| cardExample | 31439 | 18 | — | 0490-tools-2.js |
| cardSection | 31457 | 1 | — | 0490-tools-2.js |
| openCard | 31459 | 34 | — | 0490-tools-2.js |
| autoArgs | 31494 | 10 | — | 0490-tools-2.js |
| openAutoCard | 31504 | 27 | — | 0490-tools-2.js |
| keyWhere | 31535 | 8 | — | 0490-tools-2.js |
| howShown | 31543 | 1 | — | 0490-tools-2.js |
| howGo | 31544 | 1 | — | 0490-tools-2.js |
| howRow | 31545 | 9 | — | 0490-tools-2.js |
| cardForLine | 31555 | 24 | — | 0490-tools-2.js |
| cardKeys | 31580 | 1 | — | 0490-tools-2.js |
| cardHow | 31585 | 7 | — | 0490-tools-2.js |
| lsE | 31593 | 1 | — | 0490-tools-2.js |
| lsS | 31594 | 1 | — | 0490-tools-2.js |
| lessonFill | 31605 | 10 | — | 0490-tools-2.js |
| prHow | 31616 | 1 | — | 0490-tools-2.js |
| unitSheet | 31619 | 10 | — | 0490-tools-2.js |
| newestLine | 31632 | 1 | — | 0490-tools-2.js |
| openToolId | 31633 | 1 | — | 0490-tools-2.js |
| open3dTry | 31634 | 7 | — | 0490-tools-2.js |
| needLine | 31641 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 31642 | 36 | — | 0490-tools-2.js |
| openAppCard | 31678 | 9 | — | 0490-tools-2.js |
| ownFormulas | 31697 | 4 | — | 0490-tools-2.js |
| openAreaTool | 31702 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 31710 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 31722 | 8 | — | 0500-lists.js |
| openLists | 31730 | 6 | — | 0500-lists.js |
| recalcWithDigits | 31740 | 38 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 31793 | 2 | — | 0510-result-actions.js |
| copyActs | 31795 | 1 | — | 0510-result-actions.js |
| valueSheet | 31796 | 6 | — | 0510-result-actions.js |
| resultSheet | 31804 | 12 | — | 0510-result-actions.js |
| shownToEngine | 31818 | 7 | — | 0510-result-actions.js |
| keepResult | 31830 | 43 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 31987 | 198 | S, lastSaved | 0520-settings.js |
| settingsChanged | 32185 | 31 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 32218 | 10 | — | 0520-settings.js |
| fitBar | 32232 | 8 | — | 0520-settings.js |
| setPrecisionNow | 32243 | 10 | — | 0520-settings.js |
| precisionSheet | 32254 | 14 | — | 0520-settings.js |
| cycle | 32268 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 32294 | 5 | — | 0530-about.js |
| shareApp | 32300 | 6 | — | 0530-about.js |
| sendFeedback | 32308 | 9 | — | 0530-about.js |
| openAbout | 32317 | 51 | — | 0530-about.js |
| loadLicenses | 32369 | 10 | — | 0530-about.js |
| openLicenses | 32379 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| proPrompt | 32412 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 32449 | 5 | — | 0540-pro.js |
| openTerms | 32457 | 1 | — | 0540-pro.js |
| cautionLine | 32463 | 4 | — | 0540-pro.js |
| joinSentences | 32468 | 4 | — | 0540-pro.js |
| PRO_FIXED | 32473 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 32485 | 1 | — | 0540-pro.js |
| PRO_LINE | 32487 | 24 | — | 0540-pro.js |
| PRO_INFO | 32512 | 32 | — | 0540-pro.js |
| proFeatures | 32548 | 7 | — | 0540-pro.js |
| proIco | 32578 | 6 | — | 0540-pro.js |
| freeFeatures | 32585 | 6 | — | 0540-pro.js |
| openPro | 32591 | 7 | — | 0540-pro.js |
| proStrip | 32602 | 18 | — | 0540-pro.js |
| fillPro | 32620 | 78 | — | 0540-pro.js |
| buyPro | 32698 | 4 | — | 0540-pro.js |
| restorePro | 32702 | 5 | — | 0540-pro.js |
| proChanged | 32708 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 32724 | 30 | — | 0550-export.js |
| plainNumber | 32755 | 5 | — | 0550-export.js |
| clearHistImport | 32768 | 4 | histImport | 0550-export.js |
| importHistory | 32772 | 6 | histImport | 0550-export.js |
| fitFormOk | 32792 | 1 | — | 0550-export.js |
| histArith | 32793 | 15 | — | 0550-export.js |
| histValueOk | 32808 | 1 | — | 0550-export.js |
| histDec | 32816 | 1 | — | 0550-export.js |
| histKindCell | 32822 | 1 | — | 0550-export.js |
| histSolFits | 32828 | 7 | — | 0550-export.js |
| histValueFits | 32838 | 13 | — | 0550-export.js |
| histToolFromFile | 32855 | 15 | — | 0550-export.js |
| histKeyExpr | 32871 | 1 | — | 0550-export.js |
| histFromComma | 32873 | 7 | — | 0550-export.js |
| histFromFile | 32884 | 6 | — | 0550-export.js |
| histExprFromFile | 32893 | 4 | — | 0550-export.js |
| histMinute | 32899 | 1 | — | 0550-export.js |
| histFileSame | 32912 | 21 | — | 0550-export.js |
| histAnswerKey | 32936 | 6 | — | 0550-export.js |
| histSameLine | 32942 | 7 | — | 0550-export.js |
| renumberRead | 32953 | 12 | histNo | 0550-export.js |
| histTimeFromFile | 32966 | 6 | — | 0550-export.js |
| parseHistoryFile | 32973 | 66 | — | 0550-export.js |
| histCsvKey | 33046 | 1 | — | 0550-export.js |
| readHistoryFile | 33055 | 66 | histPinned | 0550-export.js |
| historyFileText | 33125 | 1 | — | 0550-export.js |
| exportHistory | 33128 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 33159 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 33164 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 33172 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 33182 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 33188 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 33197 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 33215 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 33245 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 33268 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 33275 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 33310 | 7 | — | 0570-back-pause.js |
| resetKeys | 33321 | 14 | — | 0570-back-pause.js |
| resetSheet | 33335 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 33360 | 12 | — | 0570-back-pause.js |
| undoReady | 33374 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 33378 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 33380 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 33383 | 7 | — | 0570-back-pause.js |
| resetAll | 33390 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 33420 | 5 | — | 0570-back-pause.js |
| putBackDefs | 33426 | 10 | — | 0570-back-pause.js |
| resetUndo | 33436 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 33496 | 7 | — | 0570-back-pause.js |
| backupPartOf | 33505 | 9 | — | 0570-back-pause.js |
| plainObj | 33514 | 1 | — | 0570-back-pause.js |
| nameOk | 33516 | 1 | — | 0570-back-pause.js |
| textOk | 33517 | 1 | — | 0570-back-pause.js |
| defVarOk | 33518 | 1 | — | 0570-back-pause.js |
| defFuncOk | 33519 | 1 | — | 0570-back-pause.js |
| backupValue | 33521 | 38 | — | 0570-back-pause.js |
| backupCheck | 33562 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 33611 | 4 | — | 0570-back-pause.js |
| utf8Size | 33636 | 10 | — | 0570-back-pause.js |
| megabytes | 33646 | 1 | — | 0570-back-pause.js |
| groupedInt | 33647 | 1 | — | 0570-back-pause.js |
| backupOver | 33649 | 35 | — | 0570-back-pause.js |
| backupData | 33685 | 23 | — | 0570-back-pause.js |
| backupExport | 33708 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 33745 | 12 | — | 0570-back-pause.js |
| backupImportPick | 33759 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 33777 | 13 | — | 0570-back-pause.js |
| backupArrived | 33791 | 7 | — | 0570-back-pause.js |
| backupSheet | 33799 | 25 | sheetResolve | 0570-back-pause.js |
| backupApply | 33825 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 33874 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 33875 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 33908 | 3 | — | 0580-boot.js |
| activeSkin | 33911 | 1 | — | 0580-boot.js |
| skinFace | 33913 | 6 | — | 0580-boot.js |
| openSettingAt | 33920 | 8 | — | 0580-boot.js |
| openThemes | 33929 | 5 | — | 0580-boot.js |
| closeSkinTip | 33939 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 33940 | 21 | skinTip | 0580-boot.js |
| tellBars | 33964 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 33974 | 7 | — | 0580-boot.js |
| addKeyHint | 33982 | 4 | — | 0580-boot.js |
| syncKeyHints | 33986 | 6 | — | 0580-boot.js |
| fitKeyHints | 33994 | 13 | — | 0580-boot.js |
| applyTheme | 34008 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 34039 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 34063 | 20 | — | 0580-boot.js |
| chooseLanguage | 34086 | 5 | — | 0580-boot.js |
| langAutoLabel | 34092 | 5 | — | 0580-boot.js |
| langAutoNote | 34097 | 1 | — | 0580-boot.js |
| setLanguage | 34098 | 25 | — | 0580-boot.js |
| boot | 34147 | 28 | — | 0580-boot.js |
| startupMark | 34180 | 8 | — | 0580-boot.js |
| startEngine | 34188 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
