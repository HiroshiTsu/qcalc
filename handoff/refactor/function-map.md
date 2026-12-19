# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 34,450、ページの関数の一番上の関数 1,507、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 21579 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 28966 | 700 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28092 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 22952 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21323 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4744 | 233 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 25983 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24369 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15179 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 32192 | 198 | settings | 0520-settings.js |
| liquidPaint | 20409 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 23589 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8170 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 30626 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 19403 | 177 | 3D plot | 0300-3d-plot-2.js |
| openPlot | 12422 | 174 | sliders (1.15.0) | 0190-sliders.js |
| build3d | 17742 | 174 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15402 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| compute3d | 18499 | 161 | 3D plot | 0290-3d-plot-1.js |
| liquidMesh | 20201 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 29666 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 27697 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 24650 | 148 | user definitions | 0380-user-definitions.js |
| PHYS | 30384 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 15965 | 141 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 14926 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 14682 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13058 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 19875 | 133 | 3D plot | 0300-3d-plot-2.js |
| casTry | 4180 | 130 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10429 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1304 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2252 | 19 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26213 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1203 | 13 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 9901 | 33 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1311 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1758 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 1993 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 24824 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7338 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2217 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 24930 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 27970 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1308 | 44 | 2 | keepLine, releaseKept |
| histSel | 1284 | 12 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1313 | 7 | 2 | liveCell, liveCellOff |
| page | 1593 | 7 | 2 | setPage, settingsChanged |
| sugData | 11314 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 34078 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1284 | 4 | 2 | closeNews, showNews |
| fromBand | 1314 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 446 | 3 | 2 | ansAgain, ansBack |
| committing | 4721 | 3 | 2 | commit, commitWork |
| skinTip | 34143 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1284 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1313 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1384 | 2 | 2 | autoFold, foldKeys |
| stopping | 4721 | 2 | 2 | commit, commitWork |
| refitT | 567 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 629 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1284 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1312 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4721 | 1 | 2 | commitWork, startEngine |
| nextOpts | 10760 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11314 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11314 | 1 | 2 | keepLine, updateSuggest |
| histImport | 32970 | 1 | 2 | clearHistImport, importHistory |
| S | 599 | 79 | 1 | openSettings |
| NF | 669 | 45 | 1 | applyNumFmt |
| commaMode | 669 | 36 | 1 | applyNumFmt |
| engineReady | 2776 | 11 | 1 | startEngine |
| ansNos | 1219 | 8 | 1 | setAnsNos |
| PRO | 820 | 6 | 1 | proChanged |
| keysFolded | 1802 | 6 | 1 | foldKeys |
| dualKeys | 1758 | 5 | 1 | applyDualKeys |
| histTouching | 1327 | 4 | 1 | histTouchEnd |
| rpnKeys | 1711 | 4 | 1 | buildKeypad |
| digitsSeen | 25483 | 4 | 1 | digitsMark |
| histReveal | 1317 | 3 | 1 | revealHistLine |
| pinch | 1444 | 3 | 1 | bindPinch |
| olderJob | 7338 | 3 | 1 | renderHistory |
| engineName | 32489 | 3 | 1 | startEngine |
| toastTimer | 287 | 2 | 1 | toast |
| ansFromPage | 456 | 2 | 1 | setAnsFromPage |
| memory | 1286 | 2 | 1 | memOp |
| liveRes | 1312 | 2 | 1 | showPreview |
| progEl | 1930 | 2 | 1 | progBand |
| previewTimer | 2776 | 2 | 1 | exprChanged |
| busyTimer | 4721 | 2 | 1 | commitWork |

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
| formatProblem | 789 | 19 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 821 | 8 | — | 0060-pro.js |
| proOffered | 829 | 1 | — | 0060-pro.js |
| hasPro | 830 | 1 | — | 0060-pro.js |
| proGate | 901 | 6 | — | 0060-pro.js |
| maxPrecision | 907 | 1 | — | 0060-pro.js |
| try3dLeft | 917 | 4 | — | 0060-pro.js |
| can3d | 921 | 1 | — | 0060-pro.js |
| TRY3D_LINE | 923 | 1 | — | 0060-pro.js |
| may3d | 925 | 1 | — | 0060-pro.js |
| open3dOk | 927 | 6 | — | 0060-pro.js |
| startTry3d | 933 | 6 | — | 0060-pro.js |
| endTry3d | 940 | 7 | — | 0060-pro.js |
| showTry3d | 947 | 1 | — | 0060-pro.js |
| trycadLeft | 952 | 1 | — | 0060-pro.js |
| trycadMark | 956 | 1 | — | 0060-pro.js |
| trycadWasOn | 957 | 1 | — | 0060-pro.js |
| cadOk | 958 | 12 | — | 0060-pro.js |
| endTrycad | 970 | 6 | — | 0060-pro.js |
| left3d | 978 | 6 | — | 0060-pro.js |
| reviewApi | 1008 | 4 | — | 0060-pro.js |
| reviewRec | 1012 | 1 | — | 0060-pro.js |
| installTime | 1020 | 6 | — | 0060-pro.js |
| reviewWhy | 1027 | 17 | — | 0060-pro.js |
| reviewMoment | 1045 | 6 | — | 0060-pro.js |
| askReview | 1051 | 6 | — | 0060-pro.js |
| reviewNote | 1057 | 1 | — | 0060-pro.js |
| noteUse | 1063 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1068 | 8 | — | 0060-pro.js |
| reviewDone | 1077 | 7 | — | 0060-pro.js |
| decimalsOnly | 1091 | 1 | — | 0060-pro.js |
| optsFor | 1092 | 4 | — | 0060-pro.js |
| addNotes | 1099 | 4 | — | 0060-pro.js |
| exactBeside | 1106 | 4 | — | 0060-pro.js |
| plainerForms | 1110 | 16 | — | 0060-pro.js |
| engineOpts | 1126 | 7 | — | 0060-pro.js |
| timeLimit | 1136 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1156 | 14 | — | 0070-history.js |
| histLineCheck | 1191 | 1 | — | 0070-history.js |
| numberLines | 1204 | 6 | histNo | 0070-history.js |
| ansSkip | 1218 | 1 | — | 0070-history.js |
| setAnsNos | 1227 | 4 | ansNos | 0070-history.js |
| ansOf | 1233 | 13 | — | 0070-history.js |
| ansFollowHistory | 1248 | 12 | — | 0070-history.js |
| ansNowIndex | 1261 | 6 | — | 0070-history.js |
| saveHistoryNow | 1274 | 1 | — | 0070-history.js |
| trimHistory | 1277 | 6 | — | 0070-history.js |
| clip | 1289 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1338 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1344 | 1 | — | 0080-elements-1.js |
| histUser | 1345 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1346 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1372 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1387 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1398 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1420 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1426 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1445 | 1 | — | 0080-elements-1.js |
| pinchApply | 1448 | 9 | — | 0080-elements-1.js |
| freezeLong | 1461 | 9 | — | 0080-elements-1.js |
| thawLong | 1470 | 1 | — | 0080-elements-1.js |
| bindPinch | 1471 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1579 | 1 | — | 0080-elements-1.js |
| makeKey | 1618 | 43 | — | 0080-elements-1.js |
| bindPress | 1664 | 26 | — | 0080-elements-1.js |
| openVarPop | 1693 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1707 | 1 | — | 0080-elements-1.js |
| buildKeypad | 1712 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 1760 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 1783 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 1784 | 12 | — | 0080-elements-1.js |
| foldKeys | 1803 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 1819 | 35 | — | 0080-elements-1.js |
| setPage | 1854 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 1867 | 13 | — | 0080-elements-1.js |
| updateToolbar | 1880 | 9 | — | 0080-elements-1.js |
| progOn | 1900 | 1 | — | 0080-elements-1.js |
| progDigitOk | 1901 | 4 | — | 0080-elements-1.js |
| progType | 1906 | 7 | — | 0080-elements-1.js |
| progInt | 1914 | 5 | — | 0080-elements-1.js |
| progParts | 1919 | 11 | — | 0080-elements-1.js |
| progBand | 1931 | 10 | progEl | 0080-elements-1.js |
| progSave | 1941 | 1 | — | 0080-elements-1.js |
| rpnClean | 1957 | 9 | — | 0080-elements-1.js |
| rpnItem | 1967 | 8 | — | 0080-elements-1.js |
| rpnLine | 1976 | 1 | — | 0080-elements-1.js |
| rpnFill | 1978 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 1985 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 1992 | 1 | — | 0080-elements-1.js |
| rpnSave | 1994 | 1 | — | 0080-elements-1.js |
| rpnSnap | 1995 | 1 | — | 0080-elements-1.js |
| rpnKey | 1999 | 7 | — | 0080-elements-1.js |
| rpnArg | 2009 | 14 | — | 0080-elements-1.js |
| rpnWork | 2026 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2036 | 1 | — | 0080-elements-1.js |
| rpnTake | 2037 | 15 | — | 0080-elements-1.js |
| rpnOp | 2052 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2077 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2088 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2099 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2105 | 7 | — | 0080-elements-1.js |
| rpnShown | 2116 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2129 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2160 | 6 | — | 0080-elements-1.js |
| progRefresh | 2167 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2172 | 37 | progSeq | 0080-elements-1.js |
| offerUndo | 2218 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2223 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2241 | 8 | — | 0080-elements-1.js |
| tgt | 2253 | 1 | — | 0080-elements-1.js |
| targetChanged | 2254 | 1 | — | 0080-elements-1.js |
| boxSelected | 2256 | 1 | — | 0080-elements-1.js |
| insert | 2257 | 32 | — | 0080-elements-1.js |
| naturalKey | 2294 | 17 | — | 0080-elements-1.js |
| naturalMove | 2313 | 11 | — | 0080-elements-1.js |
| mlOn | 2331 | 1 | — | 0080-elements-1.js |
| mlLoad | 2332 | 10 | — | 0080-elements-1.js |
| mlSetup | 2343 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2372 | 1 | — | 0080-elements-1.js |
| mlFromField | 2375 | 12 | — | 0080-elements-1.js |
| mlChanged | 2388 | 12 | — | 0080-elements-1.js |
| mlTidy | 2403 | 5 | — | 0080-elements-1.js |
| mlWords | 2409 | 5 | — | 0080-elements-1.js |
| mlTeX | 2419 | 15 | — | 0080-elements-1.js |
| mlInsert | 2435 | 11 | — | 0080-elements-1.js |
| mlAction | 2447 | 9 | — | 0080-elements-1.js |
| action | 2456 | 86 | — | 0080-elements-1.js |
| toggleKeyboard | 2543 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2656 | 14 | — | 0080-elements-1.js |
| autosize | 2670 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2692 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2699 | 15 | — | 0080-elements-1.js |
| revealX | 2714 | 15 | — | 0080-elements-1.js |
| focusExpr | 2729 | 10 | — | 0080-elements-1.js |
| normalizeJa | 2743 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 2759 | 7 | — | 0090-elements-2.js |
| normalizeField | 2766 | 7 | — | 0090-elements-2.js |
| noteField | 2783 | 9 | — | 0090-elements-2.js |
| stepField | 2792 | 13 | — | 0090-elements-2.js |
| syncTyping | 2807 | 1 | — | 0090-elements-2.js |
| exprChanged | 2808 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 2829 | 1 | — | 0090-elements-2.js |
| updateMathView | 2833 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 2863 | 8 | — | 0090-elements-2.js |
| mathMarks | 2874 | 9 | — | 0090-elements-2.js |
| naturalSource | 2886 | 8 | — | 0090-elements-2.js |
| revealAt | 2894 | 10 | — | 0090-elements-2.js |
| revealIn | 2905 | 5 | — | 0090-elements-2.js |
| inputNotes | 2939 | 72 | — | 0090-elements-2.js |
| withNotes | 3012 | 10 | — | 0090-elements-2.js |
| previewFor | 3024 | 26 | — | 0090-elements-2.js |
| runPreview | 3050 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3088 | 16 | — | 0090-elements-2.js |
| shownText | 3105 | 6 | — | 0090-elements-2.js |
| displayResult | 3111 | 6 | — | 0090-elements-2.js |
| copyResultText | 3119 | 5 | — | 0090-elements-2.js |
| latexOf | 3127 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3161 | 20 | — | 0090-elements-2.js |
| ungroupText | 3183 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3189 | 4 | — | 0090-elements-2.js |
| resultText | 3193 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3204 | 40 | — | 0090-elements-2.js |
| supText | 3257 | 1 | — | 0090-elements-2.js |
| topApprox | 3259 | 13 | — | 0090-elements-2.js |
| resultLines | 3273 | 7 | — | 0090-elements-2.js |
| hasUnits | 3281 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3286 | 7 | — | 0090-elements-2.js |
| numberNodes | 3296 | 41 | — | 0090-elements-2.js |
| plainInto | 3338 | 13 | — | 0090-elements-2.js |
| groupText | 3357 | 14 | — | 0090-elements-2.js |
| mathWords | 3375 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3439 | 8 | — | 0090-elements-2.js |
| mjLoad | 3453 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3473 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3510 | 7 | — | 0090-elements-2.js |
| showResult | 3517 | 20 | — | 0090-elements-2.js |
| fitLines | 3539 | 27 | — | 0090-elements-2.js |
| mathResult | 3572 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3712 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3713 | 6 | — | 0090-elements-2.js |
| endsOpen | 3720 | 1 | — | 0090-elements-2.js |
| localMessage | 3721 | 13 | — | 0090-elements-2.js |
| sayable | 3742 | 1 | — | 0090-elements-2.js |
| POLE | 3743 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 3744 | 1 | — | 0090-elements-2.js |
| typedCall | 3746 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 3757 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 3770 | 1 | — | 0100-giac-1.js |
| casKind | 3771 | 15 | — | 0100-giac-1.js |
| casRuleForm | 3790 | 11 | — | 0100-giac-1.js |
| casUnsolved | 3802 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 3812 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 3822 | 10 | — | 0100-giac-1.js |
| casHint | 3834 | 13 | — | 0100-giac-1.js |
| casLoad | 3850 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 3854 | 9 | — | 0100-giac-1.js |
| casFailText | 3865 | 1 | — | 0100-giac-1.js |
| casPlain | 3872 | 1 | — | 0100-giac-1.js |
| casShownPlain | 3873 | 1 | — | 0100-giac-1.js |
| casPlainReply | 3878 | 6 | — | 0100-giac-1.js |
| casSame | 3885 | 5 | — | 0100-giac-1.js |
| casNum | 3906 | 6 | — | 0100-giac-1.js |
| casClose | 3914 | 5 | — | 0100-giac-1.js |
| ckVerdict | 3919 | 1 | — | 0100-giac-1.js |
| listOf | 3920 | 1 | — | 0100-giac-1.js |
| casCheck | 3921 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4029 | 5 | — | 0100-giac-1.js |
| casDefinite | 4039 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4091 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4123 | 23 | — | 0100-giac-1.js |
| topSplit | 4147 | 9 | — | 0100-giac-1.js |
| casAngled | 4162 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4168 | 12 | — | 0100-giac-1.js |
| casTry | 4180 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4315 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4334 | 65 | — | 0100-giac-1.js |
| topArgs | 4400 | 10 | — | 0100-giac-1.js |
| engineForm | 4414 | 77 | — | 0100-giac-1.js |
| exactAgain | 4502 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4513 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4550 | 15 | — | 0100-giac-1.js |
| quantityName | 4565 | 1 | — | 0100-giac-1.js |
| dimText | 4567 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4579 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4584 | 25 | — | 0100-giac-1.js |
| showPreview | 4617 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4629 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4630 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4631 | 35 | — | 0100-giac-1.js |
| inchHint | 4669 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4680 | 1 | — | 0100-giac-1.js |
| symbolNote | 4681 | 20 | — | 0100-giac-1.js |
| inchNote | 4701 | 11 | — | 0100-giac-1.js |
| cutMessage | 4713 | 6 | — | 0100-giac-1.js |
| commit | 4732 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 4744 | 233 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 4992 | 1 | — | 0100-giac-1.js |
| keptStale | 4993 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 4995 | 1 | — | 0100-giac-1.js |
| flashRecorded | 4999 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5006 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 5050 | 19 | — | 0100-giac-1.js |
| releaseKept | 5071 | 31 | kept | 0100-giac-1.js |
| keptCut | 5107 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5155 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5176 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5186 | 16 | — | 0100-giac-1.js |
| definitionMade | 5202 | 27 | — | 0100-giac-1.js |
| setInput | 5230 | 8 | — | 0100-giac-1.js |
| ansResolved | 5244 | 13 | — | 0110-giac-2.js |
| ansAgain | 5262 | 22 | ansLater | 0110-giac-2.js |
| announce | 5307 | 7 | — | 0110-giac-2.js |
| formBoxes | 5340 | 1 | — | 0110-giac-2.js |
| cfRow | 5342 | 1 | — | 0110-giac-2.js |
| cfCol | 5343 | 1 | — | 0110-giac-2.js |
| cfOp | 5344 | 1 | — | 0110-giac-2.js |
| cfBig | 5345 | 1 | — | 0110-giac-2.js |
| cfT | 5346 | 1 | — | 0110-giac-2.js |
| cfLbl | 5347 | 1 | — | 0110-giac-2.js |
| textWidth | 5447 | 1 | — | 0110-giac-2.js |
| cfTeX | 5449 | 1 | — | 0110-giac-2.js |
| renderTeX | 5450 | 4 | — | 0110-giac-2.js |
| scanBox | 5458 | 11 | — | 0110-giac-2.js |
| boxText | 5470 | 5 | — | 0110-giac-2.js |
| isName | 5475 | 1 | — | 0110-giac-2.js |
| asUnknown | 5478 | 5 | — | 0110-giac-2.js |
| formUnknown | 5486 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5488 | 9 | — | 0110-giac-2.js |
| formVar | 5498 | 5 | — | 0110-giac-2.js |
| formValue | 5503 | 10 | — | 0110-giac-2.js |
| eqNames | 5514 | 4 | — | 0110-giac-2.js |
| countEq | 5518 | 1 | — | 0110-giac-2.js |
| formProblems | 5520 | 36 | — | 0110-giac-2.js |
| formMissing | 5557 | 9 | — | 0110-giac-2.js |
| openForm | 5567 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5688 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 5750 | 24 | — | 0110-giac-2.js |
| matrixLayout | 5774 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 5824 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 5828 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 5863 | 7 | — | 0110-giac-2.js |
| showCellPos | 5870 | 5 | — | 0110-giac-2.js |
| matrixExpr | 5875 | 26 | — | 0110-giac-2.js |
| equationsLayout | 5903 | 10 | — | 0110-giac-2.js |
| saveEqCells | 5913 | 1 | — | 0110-giac-2.js |
| buildEquations | 5914 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 5948 | 2 | — | 0110-giac-2.js |
| removeEquation | 5950 | 10 | — | 0110-giac-2.js |
| eqVarNames | 5961 | 6 | — | 0110-giac-2.js |
| eqSide | 5968 | 5 | — | 0110-giac-2.js |
| solveExpr | 5973 | 13 | — | 0110-giac-2.js |
| matrixProblem | 5987 | 4 | — | 0110-giac-2.js |
| closeForm | 5991 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6003 | 4 | — | 0110-giac-2.js |
| focusBox | 6010 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6019 | 11 | — | 0110-giac-2.js |
| formEnter | 6033 | 17 | — | 0110-giac-2.js |
| formChanged | 6050 | 63 | — | 0110-giac-2.js |
| revealResult | 6117 | 14 | — | 0110-giac-2.js |
| formInsert | 6132 | 17 | — | 0110-giac-2.js |
| formCalculate | 6149 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6174 | 8 | — | 0110-giac-2.js |
| formRestore | 6182 | 8 | — | 0110-giac-2.js |
| formRemember | 6191 | 19 | — | 0110-giac-2.js |
| keepDraft | 6213 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6218 | 5 | — | 0110-giac-2.js |
| formStep | 6224 | 14 | — | 0110-giac-2.js |
| formClear | 6238 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6249 | 23 | — | 0110-giac-2.js |
| matrixCells | 6273 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6283 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6296 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6313 | 6 | — | 0110-giac-2.js |
| pasteValue | 6321 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6329 | 10 | — | 0110-giac-2.js |
| pastedValues | 6340 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6351 | 48 | — | 0110-giac-2.js |
| pastedExpr | 6406 | 8 | — | 0110-giac-2.js |
| pasteToHistory | 6414 | 26 | — | 0110-giac-2.js |
| undoPasteToHistory | 6440 | 27 | — | 0110-giac-2.js |
| parseBlock | 6467 | 17 | — | 0110-giac-2.js |
| formPaste | 6484 | 42 | — | 0110-giac-2.js |
| splitTop | 6528 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6539 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6582 | 8 | — | 0110-giac-2.js |
| hasX | 6596 | 1 | — | 0110-giac-2.js |
| hasVar | 6597 | 1 | — | 0110-giac-2.js |
| r6 | 6598 | 1 | — | 0110-giac-2.js |
| eqVars | 6599 | 4 | — | 0110-giac-2.js |
| formGraphable | 6603 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6623 | 11 | — | 0110-giac-2.js |
| around | 6634 | 1 | — | 0110-giac-2.js |
| pairText | 6635 | 1 | — | 0110-giac-2.js |
| formGraph | 6636 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 6720 | 11 | — | 0120-giac-3.js |
| plotSystem | 6732 | 15 | — | 0120-giac-3.js |
| matrixRows | 6758 | 15 | — | 0120-giac-3.js |
| graphRoute | 6773 | 32 | — | 0120-giac-3.js |
| graphOf | 6805 | 23 | — | 0120-giac-3.js |
| graphLabel | 6829 | 2 | — | 0120-giac-3.js |
| plottable | 6836 | 3 | — | 0120-giac-3.js |
| updateNextBox | 6845 | 1 | — | 0120-giac-3.js |
| beforeClose | 6847 | 4 | — | 0120-giac-3.js |
| selectBox | 6853 | 17 | — | 0120-giac-3.js |
| firstPart | 6872 | 5 | — | 0120-giac-3.js |
| lineRefs | 6884 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 6885 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 6907 | 16 | — | 0120-giac-3.js |
| insertText | 6926 | 7 | — | 0120-giac-3.js |
| wrapValue | 6933 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 6947 | 7 | — | 0120-giac-3.js |
| roundHowText | 6955 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 6961 | 20 | — | 0120-giac-3.js |
| approxDecimal | 6986 | 4 | — | 0120-giac-3.js |
| halfUlp | 6991 | 5 | — | 0120-giac-3.js |
| applyUnc | 6998 | 9 | — | 0120-giac-3.js |
| settlePM | 7011 | 1 | — | 0120-giac-3.js |
| settleUnc | 7016 | 14 | — | 0120-giac-3.js |
| pmRight | 7048 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7049 | 1 | — | 0120-giac-3.js |
| lossKind | 7050 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7065 | 1 | — | 0120-giac-3.js |
| lossFound | 7068 | 17 | — | 0120-giac-3.js |
| settleLoss | 7087 | 31 | — | 0120-giac-3.js |
| lossPreview | 7120 | 6 | — | 0120-giac-3.js |
| decParts | 7127 | 6 | — | 0120-giac-3.js |
| sigDigits | 7134 | 1 | — | 0120-giac-3.js |
| roundSig | 7136 | 12 | — | 0120-giac-3.js |
| decAgree | 7149 | 7 | — | 0120-giac-3.js |
| curPrecision | 7157 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7161 | 1 | — | 0120-giac-3.js |
| ansBack | 7177 | 10 | ansLater | 0120-giac-3.js |
| hpGet | 7191 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7193 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7197 | 5 | — | 0120-giac-3.js |
| refApprox | 7203 | 10 | — | 0120-giac-3.js |
| refineRefs | 7217 | 19 | — | 0120-giac-3.js |
| endsWithValue | 7248 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7260 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7266 | 4 | — | 0120-giac-3.js |
| insertResult | 7271 | 32 | tapRef | 0120-giac-3.js |
| addTapMark | 7305 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7314 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7316 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7322 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7323 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7331 | 1 | — | 0120-giac-3.js |
| renderHistory | 7339 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7378 | 4 | — | 0120-giac-3.js |
| drawOlder | 7382 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7397 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7401 | 12 | — | 0120-giac-3.js |
| historyItem | 7414 | 52 | — | 0120-giac-3.js |
| fitResultBox | 7468 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7494 | 16 | — | 0120-giac-3.js |
| oneItems | 7515 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7516 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7517 | 11 | — | 0120-giac-3.js |
| oneLines | 7528 | 14 | — | 0120-giac-3.js |
| edgeFade | 7544 | 6 | — | 0120-giac-3.js |
| fadeSel | 7554 | 1 | — | 0120-giac-3.js |
| fadesIn | 7555 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7568 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7577 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7603 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 7654 | 1 | — | 0120-giac-3.js |
| lineFsApply | 7655 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 7663 | 32 | sheetResolve | 0120-giac-3.js |
| historyMenu | 7695 | 89 | — | 0120-giac-3.js |
| functionOfX | 7787 | 8 | — | 0120-giac-3.js |
| outerParens | 7796 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 7815 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 7874 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 7884 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 7894 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 7907 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 7911 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 7923 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 7934 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 7937 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 7957 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 7963 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 7964 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 7971 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 7998 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8018 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8128 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8170 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8359 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8424 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8456 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8476 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9588 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9600 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 9623 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 9626 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 9630 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 9647 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 9648 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 9660 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 9671 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 9733 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 9772 | 112 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 9885 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 9927 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 9934 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 9935 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 9948 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 9949 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 9950 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 9956 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 9982 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 9990 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10056 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10098 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10107 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10116 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10125 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10135 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10149 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10165 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10170 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10182 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10183 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10184 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10185 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10189 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10192 | 7 | — | 0150-a-line-of-the.js |
| ansIdx | 10200 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10201 | 9 | — | 0150-a-line-of-the.js |
| snapEntry | 10213 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10214 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10216 | 26 | — | 0150-a-line-of-the.js |
| editDependents | 10244 | 12 | — | 0150-a-line-of-the.js |
| isAnsNow | 10259 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10260 | 10 | — | 0150-a-line-of-the.js |
| redrawEntries | 10270 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10283 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10317 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10329 | 91 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10421 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10430 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10447 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10456 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10477 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10483 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10504 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10510 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10520 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 10535 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 10567 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 10572 | 36 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 10609 | 9 | undoText | 0150-a-line-of-the.js |
| panel | 10622 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 10666 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 10733 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 10741 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 10761 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 10766 | 14 | — | 0160-examples.js |
| runStarter | 10780 | 6 | nextOpts | 0160-examples.js |
| useExample | 10928 | 5 | — | 0160-examples.js |
| openExamples | 10933 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 10967 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11002 | 7 | — | 0170-catalogs.js |
| catName | 11046 | 1 | — | 0170-catalogs.js |
| openCatalog | 11181 | 73 | — | 0170-catalogs.js |
| catalogRow | 11254 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11287 | 11 | — | 0170-catalogs.js |
| useItem | 11298 | 5 | — | 0170-catalogs.js |
| unitText | 11340 | 5 | — | 0170-catalogs.js |
| loadSugData | 11345 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11352 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11380 | 11 | — | 0170-catalogs.js |
| lookupUnit | 11391 | 15 | — | 0170-catalogs.js |
| unitsIn | 11408 | 14 | — | 0170-catalogs.js |
| unitNote | 11422 | 1 | — | 0170-catalogs.js |
| conversionChips | 11424 | 13 | — | 0170-catalogs.js |
| nameChips | 11439 | 38 | — | 0170-catalogs.js |
| unitCategory | 11478 | 4 | — | 0170-catalogs.js |
| showSuggest | 11482 | 11 | — | 0170-catalogs.js |
| applySuggest | 11494 | 15 | — | 0170-catalogs.js |
| ARG_WORDS | 11514 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 11554 | 62 | — | 0170-catalogs.js |
| argContext | 11621 | 18 | — | 0170-catalogs.js |
| updateArgHint | 11639 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 11674 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 11702 | 1 | — | 0180-plot.js |
| topParts | 11704 | 12 | — | 0180-plot.js |
| topEquals | 11717 | 9 | — | 0180-plot.js |
| lineItems | 11729 | 28 | — | 0180-plot.js |
| equal2dKey | 11761 | 1 | — | 0180-plot.js |
| equal2dFor | 11762 | 9 | — | 0180-plot.js |
| plotItems | 11771 | 7 | — | 0180-plot.js |
| boxKind | 11779 | 1 | — | 0180-plot.js |
| tRange | 11781 | 1 | — | 0180-plot.js |
| sampleCurve | 11783 | 27 | — | 0180-plot.js |
| marchCells | 11812 | 48 | — | 0180-plot.js |
| gridAxis | 11860 | 1 | — | 0180-plot.js |
| computeImplicit | 11862 | 45 | — | 0180-plot.js |
| implicitWindow | 11908 | 8 | — | 0180-plot.js |
| shownExpr | 11919 | 1 | — | 0180-plot.js |
| setItems | 11920 | 25 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 11957 | 1 | — | 0190-sliders.js |
| sliderLetters | 11959 | 13 | — | 0190-sliders.js |
| withSliders | 11973 | 4 | — | 0190-sliders.js |
| sliderOf | 11980 | 9 | — | 0190-sliders.js |
| sliderSet | 11989 | 5 | — | 0190-sliders.js |
| sliderNum | 11995 | 5 | — | 0190-sliders.js |
| sliderValues | 12000 | 5 | — | 0190-sliders.js |
| sliderShown | 12005 | 1 | — | 0190-sliders.js |
| sliderBox | 12008 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12134 | 22 | — | 0190-sliders.js |
| sliderGif | 12158 | 39 | — | 0190-sliders.js |
| frameWithBand | 12198 | 12 | — | 0190-sliders.js |
| closedCurve | 12212 | 6 | — | 0190-sliders.js |
| selfCrossings | 12224 | 35 | — | 0190-sliders.js |
| crossesItself | 12259 | 38 | — | 0190-sliders.js |
| overlapShare | 12300 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12336 | 1 | — | 0190-sliders.js |
| curveValue | 12337 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12351 | 23 | — | 0190-sliders.js |
| computeCurves | 12374 | 9 | — | 0190-sliders.js |
| curvesBox | 12384 | 8 | — | 0190-sliders.js |
| drawCurves | 12392 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12412 | 10 | — | 0190-sliders.js |
| openPlot | 12422 | 174 | — | 0190-sliders.js |
| openPlotWith | 12604 | 30 | — | 0190-sliders.js |
| askEngine | 12640 | 4 | — | 0190-sliders.js |
| numValue | 12648 | 4 | — | 0190-sliders.js |
| exactText | 12653 | 4 | — | 0190-sliders.js |
| applyPending | 12658 | 35 | — | 0190-sliders.js |
| compute | 12693 | 84 | — | 0190-sliders.js |
| autoView | 12777 | 50 | — | 0190-sliders.js |
| ctlRoom | 12828 | 4 | — | 0190-sliders.js |
| withoutRoom | 12833 | 5 | — | 0190-sliders.js |
| gifRoom | 12839 | 5 | — | 0190-sliders.js |
| niceStep | 12844 | 6 | — | 0190-sliders.js |
| engineNum | 12851 | 3 | — | 0190-sliders.js |
| fmt | 12855 | 7 | — | 0190-sliders.js |
| gridValues | 12864 | 8 | — | 0190-sliders.js |
| viewOk | 12873 | 4 | — | 0190-sliders.js |
| draw | 12877 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 12988 | 27 | — | 0190-sliders.js |
| shortValue | 13017 | 10 | — | 0190-sliders.js |
| zoom | 13027 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13058 | 134 | — | 0190-sliders.js |
| showPoint | 13192 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13218 | 42 | — | 0200-calculus-in-the-2d.js |
| measRound | 13264 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13265 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13270 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13286 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13290 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13291 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13306 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13332 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13339 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13354 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13395 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13399 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13400 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13402 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13411 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13422 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13433 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13444 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13468 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13481 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 13502 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 13509 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 13516 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 13535 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 13553 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 13555 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 13568 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 13595 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 13597 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 13602 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 13615 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 13623 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 13625 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 13644 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 13667 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 13673 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 13680 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 13699 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 13725 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 13737 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 13750 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 13757 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 13758 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 13760 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 13761 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 13767 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 13784 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 13811 | 61 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 13878 | 56 | — | 0230-area.js |
| syncAreaBox | 13935 | 8 | — | 0230-area.js |
| setAreaOpen | 13945 | 11 | — | 0230-area.js |
| revToggled | 13958 | 11 | — | 0230-area.js |
| revFailed | 13977 | 6 | — | 0230-area.js |
| revLit | 13983 | 1 | — | 0230-area.js |
| revTo3d | 13984 | 25 | — | 0230-area.js |
| revHint | 14011 | 5 | — | 0230-area.js |
| revReady | 14018 | 7 | — | 0230-area.js |
| buildShapes | 14029 | 27 | — | 0230-area.js |
| buildShapes2d | 14056 | 1 | — | 0230-area.js |
| drawShape2d | 14059 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14070 | 19 | — | 0230-area.js |
| areaG | 14089 | 1 | — | 0230-area.js |
| areaTyped | 14093 | 1 | — | 0230-area.js |
| areaPairChanged | 14094 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14161 | 16 | — | 0230-area.js |
| findCrossings | 14179 | 32 | — | 0230-area.js |
| niceNumber | 14213 | 14 | — | 0230-area.js |
| short | 14227 | 1 | — | 0230-area.js |
| numberPart | 14229 | 4 | — | 0230-area.js |
| splitRoots | 14234 | 8 | — | 0230-area.js |
| computeArea | 14245 | 9 | — | 0230-area.js |
| areaKey | 14255 | 4 | — | 0230-area.js |
| showAreaMode | 14259 | 7 | — | 0230-area.js |
| setAreaMode | 14266 | 11 | — | 0230-area.js |
| revealArea | 14278 | 9 | — | 0230-area.js |
| computeAreaOnly | 14288 | 72 | — | 0230-area.js |
| numberPartVec | 14360 | 1 | — | 0230-area.js |
| seriesY | 14363 | 11 | — | 0230-area.js |
| drawArea | 14374 | 88 | — | 0230-area.js |
| fmtK | 14463 | 5 | — | 0230-area.js |
| revState | 14469 | 4 | — | 0230-area.js |
| revUndoable | 14473 | 12 | — | 0230-area.js |
| revRestore | 14485 | 7 | — | 0230-area.js |
| revOpen | 14493 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 14512 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 14513 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 14515 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 14518 | 8 | — | 0240-solids-of-revolution.js |
| revAt | 14527 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 14530 | 8 | — | 0240-solids-of-revolution.js |
| revCuts | 14542 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 14576 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 14583 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 14591 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 14611 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 14621 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 14625 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 14680 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 14682 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 14820 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 14847 | 76 | — | 0240-solids-of-revolution.js |
| buildRevolution | 14926 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15068 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15100 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15113 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15129 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15130 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15132 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15144 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15157 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15164 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15168 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15179 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15385 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15402 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 15568 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 15586 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 15589 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 15613 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 15633 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 15640 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 15665 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 15678 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 15744 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 15857 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 15892 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 15905 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 15934 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 15956 | 1 | — | 0260-volume.js |
| shapeTo3d | 15958 | 7 | — | 0260-volume.js |
| buildVolume3d | 15965 | 141 | — | 0260-volume.js |
| volumeAuto | 16108 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16120 | 5 | — | 0260-volume.js |
| drawSphere | 16127 | 25 | — | 0260-volume.js |
| clearVolume | 16153 | 8 | — | 0260-volume.js |
| setVolumeShade | 16163 | 14 | — | 0260-volume.js |
| solidNow | 16185 | 7 | — | 0260-volume.js |
| showSolidValues | 16192 | 17 | — | 0260-volume.js |
| solidRefresh | 16210 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16215 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16222 | 30 | — | 0260-volume.js |
| volumeSetup | 16253 | 10 | — | 0260-volume.js |
| realRegion | 16273 | 9 | — | 0260-volume.js |
| findRealRegion | 16282 | 58 | — | 0260-volume.js |
| signChanges | 16341 | 9 | — | 0260-volume.js |
| polar | 16350 | 1 | — | 0260-volume.js |
| regionExpr | 16353 | 6 | — | 0260-volume.js |
| regionNumeric | 16361 | 10 | — | 0260-volume.js |
| regionDigits | 16372 | 1 | — | 0260-volume.js |
| regionExact | 16378 | 1 | — | 0260-volume.js |
| regionIntegral | 16381 | 9 | — | 0260-volume.js |
| aboutValue | 16391 | 1 | — | 0260-volume.js |
| computeVolume | 16394 | 32 | — | 0260-volume.js |
| encOffer | 16429 | 9 | — | 0260-volume.js |
| computeSurface | 16440 | 64 | — | 0260-volume.js |
| encD | 16527 | 1 | — | 0260-volume.js |
| encGrid | 16529 | 5 | — | 0260-volume.js |
| encParts | 16535 | 22 | — | 0260-volume.js |
| encEdge | 16559 | 14 | — | 0260-volume.js |
| nearSimples | 16574 | 12 | — | 0260-volume.js |
| nearSimple | 16586 | 1 | — | 0260-volume.js |
| shiftSq | 16588 | 1 | — | 0260-volume.js |
| encValues | 16590 | 1 | — | 0260-volume.js |
| encRound | 16592 | 39 | — | 0260-volume.js |
| encRect | 16633 | 33 | — | 0260-volume.js |
| encSum | 16668 | 28 | — | 0260-volume.js |
| encNumeric | 16698 | 6 | — | 0260-volume.js |
| encText | 16705 | 12 | — | 0260-volume.js |
| encExpr | 16719 | 13 | — | 0260-volume.js |
| encIntegral | 16734 | 20 | — | 0260-volume.js |
| encRegion | 16757 | 34 | — | 0260-volume.js |
| computeEnclosed | 16792 | 72 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 16881 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 16882 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 16896 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 16913 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 16915 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17014 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17086 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17103 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17103 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17105 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17112 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17127 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17135 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17141 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17175 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17185 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17196 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17280 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17286 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17304 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17377 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17379 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17388 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17413 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17444 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 17510 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 17530 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 17543 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 17554 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 17555 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 17561 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 17611 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 17612 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 17618 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 17642 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 17651 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 17682 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 17689 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 17692 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 17699 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 17717 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 17721 | 13 | — | 0290-3d-plot-1.js |
| viridis | 17736 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 17741 | 1 | — | 0290-3d-plot-1.js |
| build3d | 17742 | 174 | — | 0290-3d-plot-1.js |
| zRange3d | 17917 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 17930 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 17980 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 17988 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18004 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18038 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18056 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18057 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18064 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18070 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18082 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18087 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18102 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18121 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18142 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18192 | 10 | — | 0290-3d-plot-1.js |
| labText | 18203 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18206 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18207 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18218 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18233 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18238 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18257 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18272 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18301 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18303 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18305 | 1 | — | 0290-3d-plot-1.js |
| digits | 18307 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18317 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18321 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18328 | 29 | — | 0290-3d-plot-1.js |
| digText | 18358 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18367 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18369 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18371 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18375 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18387 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18467 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 18476 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 18492 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 18499 | 161 | — | 0290-3d-plot-1.js |
| legend3d | 18663 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 18690 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 18719 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 18740 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 18752 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 18765 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 18778 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 18838 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 18841 | 12 | — | 0290-3d-plot-1.js |
| specRims | 18870 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 18948 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 18979 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19021 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19067 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19074 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19080 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19089 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19094 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19100 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19101 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19102 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19106 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19107 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19108 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19116 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19168 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19192 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19249 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19279 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19310 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19334 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19341 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19396 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19403 | 177 | — | 0300-3d-plot-2.js |
| matLook | 19614 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 19633 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 19676 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 19679 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 19680 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 19682 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 19686 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 19692 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 19807 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 19855 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 19875 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20010 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20023 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20080 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20201 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20366 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20409 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 20609 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 20630 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 20632 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 20643 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 20662 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 20693 | 1 | — | 0310-3d-plot-3.js |
| pp | 20695 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 20698 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 20705 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 20715 | 5 | — | 0310-3d-plot-3.js |
| earClip | 20722 | 32 | — | 0310-3d-plot-3.js |
| revolve | 20760 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 20800 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 20808 | 5 | — | 0310-3d-plot-3.js |
| extrude | 20815 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 20845 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 20847 | 5 | — | 0310-3d-plot-3.js |
| headPts | 20854 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 20871 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 20885 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 20960 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21075 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21145 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21174 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21227 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21252 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21311 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21323 | 251 | — | 0310-3d-plot-3.js |
| modelData | 21575 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 21579 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22362 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22375 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22396 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22427 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 22647 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 22648 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 22650 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 22659 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 22660 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 22662 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 22665 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 22666 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 22672 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 22683 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 22684 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 22697 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 22730 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 22742 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 22762 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 22785 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 22809 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 22830 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 22845 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 22865 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 22890 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 22900 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 22923 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 22952 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 23474 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 23480 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 23482 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 23501 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 23559 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 23563 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 23569 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 23577 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 23589 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 23789 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 23792 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 23795 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 23796 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 23797 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 23823 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 23830 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 23842 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 23851 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 23871 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 23894 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 23900 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 23904 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 23923 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 23961 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24005 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24039 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24041 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24042 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24048 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24050 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24062 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24075 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24087 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24098 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24117 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24130 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24152 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24159 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24171 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24176 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24221 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24249 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24264 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24301 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24369 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 24578 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 24603 | 14 | — | 0380-user-definitions.js |
| noteNames | 24618 | 10 | — | 0380-user-definitions.js |
| defineAgain | 24630 | 20 | — | 0380-user-definitions.js |
| openDefs | 24650 | 148 | — | 0380-user-definitions.js |
| updateVarsBtn | 24799 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 24807 | 15 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 24825 | 9 | — | 0390-exchange-rates.js |
| openRates | 24834 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 24868 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 24875 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 24886 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 24896 | 16 | — | 0400-history-search-selection.js |
| openHistSelect | 24931 | 15 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 24946 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 24957 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 24968 | 10 | selLast | 0400-history-search-selection.js |
| updateSelected | 24978 | 33 | selSeq | 0400-history-search-selection.js |
| answerNumber | 25014 | 12 | — | 0400-history-search-selection.js |
| valueNumber | 25027 | 5 | — | 0400-history-search-selection.js |
| numbersOf | 25034 | 12 | — | 0400-history-search-selection.js |
| selMore | 25046 | 29 | — | 0400-history-search-selection.js |
| numbersTo | 25076 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25081 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25092 | 4 | — | 0400-history-search-selection.js |
| tableAnswer | 25096 | 10 | — | 0400-history-search-selection.js |
| tableExpr | 25109 | 5 | — | 0400-history-search-selection.js |
| copySelectedTable | 25114 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25139 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25164 | 12 | — | 0410-memory-keys.js |
| showMemory | 25176 | 4 | — | 0410-memory-keys.js |
| memOp | 25180 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 25232 | 9 | — | 0420-what-is-new.js |
| NEWS_21 | 25245 | 9 | — | 0420-what-is-new.js |
| newsOlder | 25255 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 25261 | 5 | — | 0420-what-is-new.js |
| closeNews | 25268 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25269 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 25314 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 25337 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 25338 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 25341 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 25352 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 25354 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 25383 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 25393 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 25398 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 25407 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 25457 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 25459 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 25475 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 25484 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 25492 | 9 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 25504 | 9 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 25519 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 25526 | 14 | — | 0430-display-digits-per-screen.js |
| seenExact | 25542 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 25545 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 25551 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 25560 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 25570 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 25581 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 25604 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 25625 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 25626 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 25640 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 25646 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 25652 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 25667 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtNum | 25767 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 25795 | 4 | — | 0440-everyday-calculations.js |
| readBox | 25801 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 25810 | 4 | — | 0440-everyday-calculations.js |
| decOf | 25819 | 3 | — | 0440-everyday-calculations.js |
| decShown | 25824 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 25829 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 25830 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 25831 | 7 | — | 0440-everyday-calculations.js |
| numBox | 25840 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 25845 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 25856 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 25863 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 25887 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 25890 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 25907 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 25938 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 25943 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 25946 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 25949 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 25953 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 25964 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 25983 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26198 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 26216 | 1 | — | 0440-everyday-calculations.js |
| csvText | 26218 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 26226 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 26229 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 26238 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 26245 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 26252 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 26280 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 26281 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 26285 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 26297 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 26311 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 26373 | 25 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 26402 | 69 | — | 0440-everyday-calculations.js |
| splitExact | 26479 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 26492 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 26525 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 26588 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 26590 | 30 | — | 0440-everyday-calculations.js |
| investLine | 26626 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 26633 | 1 | — | 0445-everyday-calculations-2.js |
| money | 26635 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 26636 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 26637 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 26639 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 26640 | 1 | — | 0445-everyday-calculations-2.js |
| boxDec | 26644 | 4 | — | 0445-everyday-calculations-2.js |
| decExpr | 26650 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 26654 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 26654 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 26656 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 26657 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 26658 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 26660 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 26662 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 26675 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 26681 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 26684 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 26685 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 26689 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 26748 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 26758 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 26768 | 89 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 26863 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 26937 | 45 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 26984 | 70 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27055 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27095 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27100 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27106 | 51 | — | 0445-everyday-calculations-2.js |
| eraOf | 27161 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27168 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27170 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 27190 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 27191 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 27192 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 27194 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 27197 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 27198 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 27244 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 27259 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 27263 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 27269 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 27275 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 27321 | 1 | — | 0450-conversion.js |
| fuelFrom | 27322 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 27325 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 27344 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 27346 | 5 | — | 0460-statistics-1.js |
| statNum | 27352 | 12 | — | 0460-statistics-1.js |
| statNumAll | 27367 | 5 | — | 0460-statistics-1.js |
| statVal | 27376 | 4 | — | 0460-statistics-1.js |
| statPlain | 27387 | 16 | — | 0460-statistics-1.js |
| statTextTo | 27408 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 27420 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 27431 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 27444 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 27451 | 4 | — | 0460-statistics-1.js |
| statMedian | 27461 | 1 | — | 0460-statistics-1.js |
| statSum | 27465 | 5 | — | 0460-statistics-1.js |
| statOne | 27471 | 17 | — | 0460-statistics-1.js |
| allSame | 27491 | 1 | — | 0460-statistics-1.js |
| statLine | 27494 | 17 | — | 0460-statistics-1.js |
| statR2 | 27513 | 10 | — | 0460-statistics-1.js |
| statModels | 27524 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 27643 | 5 | — | 0460-statistics-1.js |
| noteExpand | 27653 | 14 | — | 0460-statistics-1.js |
| slipKey | 27695 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 27697 | 155 | — | 0460-statistics-1.js |
| importDecode | 27867 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 27884 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 27905 | 7 | — | 0460-statistics-1.js |
| importParse | 27913 | 33 | — | 0460-statistics-1.js |
| importFailText | 27946 | 9 | — | 0460-statistics-1.js |
| messageSheet | 27957 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 27972 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28047 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28072 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28078 | 2 | — | 0460-statistics-1.js |
| noteWord | 28081 | 1 | — | 0460-statistics-1.js |
| noteUses | 28083 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28092 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 28743 | 9 | — | 0460-statistics-1.js |
| DISTS | 28753 | 7 | — | 0460-statistics-1.js |
| distCheck | 28762 | 7 | — | 0460-statistics-1.js |
| distPdf | 28770 | 14 | — | 0460-statistics-1.js |
| distMoments | 28785 | 7 | — | 0470-statistics-2.js |
| distRange | 28792 | 8 | — | 0470-statistics-2.js |
| distExpr | 28806 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 28823 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 28866 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 28894 | 15 | — | 0470-statistics-2.js |
| niceTicks | 28910 | 8 | — | 0470-statistics-2.js |
| tickNum | 28918 | 1 | — | 0470-statistics-2.js |
| binStep | 28922 | 10 | — | 0470-statistics-2.js |
| statPoly | 28933 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 28954 | 1 | — | 0470-statistics-2.js |
| fitLocked | 28956 | 1 | — | 0470-statistics-2.js |
| statsWith | 28960 | 6 | — | 0470-statistics-2.js |
| openStatsTool | 28966 | 700 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 29666 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 30029 | 1 | — | 0480-tools-1.js |
| toolMatches | 30030 | 6 | — | 0480-tools-1.js |
| toolTexts | 30041 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 30054 | 1 | — | 0480-tools-1.js |
| loadIT0 | 30063 | 4 | — | 0480-tools-1.js |
| toolMoment | 30072 | 1 | — | 0480-tools-1.js |
| toolCopy | 30073 | 1 | — | 0480-tools-1.js |
| toolKeep | 30074 | 1 | — | 0480-tools-1.js |
| toolMemo | 30076 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 30077 | 1 | — | 0480-tools-1.js |
| itApi | 30078 | 8 | — | 0480-tools-1.js |
| loadCAD | 30087 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 30093 | 4 | — | 0480-tools-1.js |
| cadApi | 30097 | 12 | — | 0480-tools-1.js |
| openCAD | 30109 | 4 | — | 0480-tools-1.js |
| pickCad | 30115 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 30140 | 8 | — | 0480-tools-1.js |
| cadArrived | 30148 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 30175 | 1 | — | 0480-tools-1.js |
| loadAR0 | 30178 | 4 | — | 0480-tools-1.js |
| arApi | 30184 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 30191 | 3 | — | 0480-tools-1.js |
| loadTech | 30197 | 4 | — | 0480-tools-1.js |
| jsonOf | 30201 | 1 | — | 0480-tools-1.js |
| techApi | 30202 | 23 | — | 0480-tools-1.js |
| openTech | 30225 | 3 | — | 0480-tools-1.js |
| addToolLine | 30230 | 11 | histPinned | 0480-tools-1.js |
| openToolLine | 30241 | 1 | — | 0480-tools-1.js |
| itKindOf | 30246 | 10 | — | 0480-tools-1.js |
| itWork | 30256 | 4 | — | 0480-tools-1.js |
| itPreview | 30261 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 30269 | 6 | — | 0480-tools-1.js |
| updateItBand | 30278 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 30294 | 3 | — | 0480-tools-1.js |
| useTool | 30297 | 11 | — | 0480-tools-1.js |
| toolRow | 30308 | 5 | — | 0480-tools-1.js |
| openTools | 30313 | 34 | — | 0480-tools-1.js |
| PH_CATS | 30356 | 2 | — | 0480-tools-1.js |
| PV | 30359 | 23 | — | 0480-tools-1.js |
| PHYS | 30384 | 144 | — | 0480-tools-1.js |
| sigDigits | 30529 | 8 | — | 0480-tools-1.js |
| sigRound | 30539 | 13 | — | 0480-tools-1.js |
| unitShow | 30553 | 1 | — | 0480-tools-1.js |
| supNum | 30554 | 1 | — | 0480-tools-1.js |
| unitDim | 30557 | 8 | — | 0480-tools-1.js |
| physValue | 30567 | 11 | — | 0480-tools-1.js |
| physParse | 30579 | 6 | — | 0480-tools-1.js |
| physSolve | 30586 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 30626 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 30823 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 30824 | 1 | — | 0480-tools-1.js |
| prRng | 30827 | 5 | — | 0480-tools-1.js |
| prGcd | 30832 | 1 | — | 0480-tools-1.js |
| prQ | 30833 | 1 | — | 0480-tools-1.js |
| prQtext | 30834 | 1 | — | 0480-tools-1.js |
| prPoly | 30837 | 9 | — | 0480-tools-1.js |
| prMake | 30847 | 75 | — | 0480-tools-1.js |
| prSteps | 30923 | 1 | — | 0480-tools-1.js |
| prAsk | 30924 | 6 | — | 0480-tools-1.js |
| prAnswer | 30931 | 8 | — | 0480-tools-1.js |
| prParts | 30940 | 7 | — | 0480-tools-1.js |
| prJudge | 30948 | 23 | — | 0480-tools-1.js |
| prHint | 30972 | 11 | — | 0480-tools-1.js |
| prRedo | 30983 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 30984 | 1 | — | 0480-tools-1.js |
| prRedoDel | 30985 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 30989 | 2 | — | 0480-tools-1.js |
| prIsIT | 30991 | 1 | — | 0480-tools-1.js |
| prSub | 30992 | 1 | — | 0480-tools-1.js |
| prGroup4 | 30993 | 1 | — | 0480-tools-1.js |
| prMakeIT | 30994 | 76 | — | 0480-tools-1.js |
| prAskIT | 31070 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 31096 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 31108 | 18 | — | 0480-tools-1.js |
| prHintIT | 31127 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 31155 | 32 | — | 0480-tools-1.js |
| itGoName | 31303 | 6 | — | 0490-tools-2.js |
| itGo | 31309 | 4 | — | 0490-tools-2.js |
| itIndexInto | 31314 | 23 | — | 0490-tools-2.js |
| openITIndex | 31337 | 12 | — | 0490-tools-2.js |
| prPrintPage | 31351 | 13 | — | 0490-tools-2.js |
| prPrint | 31364 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 31374 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 31484 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 31568 | 1 | — | 0490-tools-2.js |
| cardOf | 31577 | 1 | — | 0490-tools-2.js |
| levelName | 31578 | 1 | — | 0490-tools-2.js |
| openLearn | 31579 | 29 | — | 0490-tools-2.js |
| cardGraph | 31609 | 34 | — | 0490-tools-2.js |
| cardExample | 31644 | 18 | — | 0490-tools-2.js |
| cardSection | 31662 | 1 | — | 0490-tools-2.js |
| openCard | 31664 | 34 | — | 0490-tools-2.js |
| autoArgs | 31699 | 10 | — | 0490-tools-2.js |
| openAutoCard | 31709 | 27 | — | 0490-tools-2.js |
| keyWhere | 31740 | 8 | — | 0490-tools-2.js |
| howShown | 31748 | 1 | — | 0490-tools-2.js |
| howGo | 31749 | 1 | — | 0490-tools-2.js |
| howRow | 31750 | 9 | — | 0490-tools-2.js |
| cardForLine | 31760 | 24 | — | 0490-tools-2.js |
| cardKeys | 31785 | 1 | — | 0490-tools-2.js |
| cardHow | 31790 | 7 | — | 0490-tools-2.js |
| lsE | 31798 | 1 | — | 0490-tools-2.js |
| lsS | 31799 | 1 | — | 0490-tools-2.js |
| lessonFill | 31810 | 10 | — | 0490-tools-2.js |
| prHow | 31821 | 1 | — | 0490-tools-2.js |
| unitSheet | 31824 | 10 | — | 0490-tools-2.js |
| newestLine | 31837 | 1 | — | 0490-tools-2.js |
| openToolId | 31838 | 1 | — | 0490-tools-2.js |
| open3dTry | 31839 | 7 | — | 0490-tools-2.js |
| needLine | 31846 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 31847 | 36 | — | 0490-tools-2.js |
| openAppCard | 31883 | 9 | — | 0490-tools-2.js |
| ownFormulas | 31902 | 4 | — | 0490-tools-2.js |
| openAreaTool | 31907 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 31915 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 31927 | 8 | — | 0500-lists.js |
| openLists | 31935 | 6 | — | 0500-lists.js |
| recalcWithDigits | 31945 | 38 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 31998 | 2 | — | 0510-result-actions.js |
| copyActs | 32000 | 1 | — | 0510-result-actions.js |
| valueSheet | 32001 | 6 | — | 0510-result-actions.js |
| resultSheet | 32009 | 12 | — | 0510-result-actions.js |
| shownToEngine | 32023 | 7 | — | 0510-result-actions.js |
| keepResult | 32035 | 43 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 32192 | 198 | S, lastSaved | 0520-settings.js |
| settingsChanged | 32390 | 31 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 32423 | 10 | — | 0520-settings.js |
| fitBar | 32437 | 8 | — | 0520-settings.js |
| setPrecisionNow | 32448 | 10 | — | 0520-settings.js |
| precisionSheet | 32459 | 14 | — | 0520-settings.js |
| cycle | 32473 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 32499 | 5 | — | 0530-about.js |
| shareApp | 32505 | 6 | — | 0530-about.js |
| sendFeedback | 32513 | 9 | — | 0530-about.js |
| openAbout | 32522 | 51 | — | 0530-about.js |
| loadLicenses | 32574 | 10 | — | 0530-about.js |
| openLicenses | 32584 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| proPrompt | 32617 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 32654 | 5 | — | 0540-pro.js |
| openTerms | 32662 | 1 | — | 0540-pro.js |
| cautionLine | 32668 | 4 | — | 0540-pro.js |
| joinSentences | 32673 | 4 | — | 0540-pro.js |
| PRO_FIXED | 32678 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 32690 | 1 | — | 0540-pro.js |
| PRO_LINE | 32692 | 24 | — | 0540-pro.js |
| PRO_INFO | 32717 | 32 | — | 0540-pro.js |
| proFeatures | 32753 | 7 | — | 0540-pro.js |
| proIco | 32783 | 6 | — | 0540-pro.js |
| freeFeatures | 32790 | 6 | — | 0540-pro.js |
| openPro | 32796 | 7 | — | 0540-pro.js |
| proStrip | 32807 | 18 | — | 0540-pro.js |
| fillPro | 32825 | 78 | — | 0540-pro.js |
| buyPro | 32903 | 4 | — | 0540-pro.js |
| restorePro | 32907 | 5 | — | 0540-pro.js |
| proChanged | 32913 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 32929 | 30 | — | 0550-export.js |
| plainNumber | 32960 | 5 | — | 0550-export.js |
| clearHistImport | 32973 | 4 | histImport | 0550-export.js |
| importHistory | 32977 | 6 | histImport | 0550-export.js |
| fitFormOk | 32997 | 1 | — | 0550-export.js |
| histArith | 32998 | 15 | — | 0550-export.js |
| histValueOk | 33013 | 1 | — | 0550-export.js |
| histDec | 33021 | 1 | — | 0550-export.js |
| histKindCell | 33027 | 1 | — | 0550-export.js |
| histSolFits | 33033 | 7 | — | 0550-export.js |
| histValueFits | 33043 | 13 | — | 0550-export.js |
| histToolFromFile | 33060 | 15 | — | 0550-export.js |
| histKeyExpr | 33076 | 1 | — | 0550-export.js |
| histFromComma | 33078 | 7 | — | 0550-export.js |
| histFromFile | 33089 | 6 | — | 0550-export.js |
| histExprFromFile | 33098 | 4 | — | 0550-export.js |
| histMinute | 33104 | 1 | — | 0550-export.js |
| histFileSame | 33117 | 21 | — | 0550-export.js |
| histAnswerKey | 33141 | 6 | — | 0550-export.js |
| histSameLine | 33147 | 7 | — | 0550-export.js |
| renumberRead | 33158 | 12 | histNo | 0550-export.js |
| histTimeFromFile | 33171 | 6 | — | 0550-export.js |
| parseHistoryFile | 33178 | 66 | — | 0550-export.js |
| histCsvKey | 33251 | 1 | — | 0550-export.js |
| readHistoryFile | 33260 | 66 | histPinned | 0550-export.js |
| historyFileText | 33330 | 1 | — | 0550-export.js |
| exportHistory | 33333 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 33364 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 33369 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 33377 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 33387 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 33393 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 33402 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 33420 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 33450 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 33473 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 33480 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 33515 | 7 | — | 0570-back-pause.js |
| resetKeys | 33526 | 14 | — | 0570-back-pause.js |
| resetSheet | 33540 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 33565 | 12 | — | 0570-back-pause.js |
| undoReady | 33579 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 33583 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 33585 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 33588 | 7 | — | 0570-back-pause.js |
| resetAll | 33595 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 33625 | 5 | — | 0570-back-pause.js |
| putBackDefs | 33631 | 10 | — | 0570-back-pause.js |
| resetUndo | 33641 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 33701 | 7 | — | 0570-back-pause.js |
| backupPartOf | 33710 | 9 | — | 0570-back-pause.js |
| plainObj | 33719 | 1 | — | 0570-back-pause.js |
| nameOk | 33721 | 1 | — | 0570-back-pause.js |
| textOk | 33722 | 1 | — | 0570-back-pause.js |
| defVarOk | 33723 | 1 | — | 0570-back-pause.js |
| defFuncOk | 33724 | 1 | — | 0570-back-pause.js |
| backupValue | 33726 | 38 | — | 0570-back-pause.js |
| backupCheck | 33767 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 33816 | 4 | — | 0570-back-pause.js |
| utf8Size | 33841 | 10 | — | 0570-back-pause.js |
| megabytes | 33851 | 1 | — | 0570-back-pause.js |
| groupedInt | 33852 | 1 | — | 0570-back-pause.js |
| backupOver | 33854 | 35 | — | 0570-back-pause.js |
| backupData | 33890 | 23 | — | 0570-back-pause.js |
| backupExport | 33913 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 33950 | 12 | — | 0570-back-pause.js |
| backupImportPick | 33964 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 33982 | 13 | — | 0570-back-pause.js |
| backupArrived | 33996 | 7 | — | 0570-back-pause.js |
| backupSheet | 34004 | 25 | sheetResolve | 0570-back-pause.js |
| backupApply | 34030 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 34079 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 34080 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 34113 | 3 | — | 0580-boot.js |
| activeSkin | 34116 | 1 | — | 0580-boot.js |
| skinFace | 34118 | 6 | — | 0580-boot.js |
| openSettingAt | 34125 | 8 | — | 0580-boot.js |
| openThemes | 34134 | 5 | — | 0580-boot.js |
| closeSkinTip | 34144 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 34145 | 21 | skinTip | 0580-boot.js |
| tellBars | 34169 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 34179 | 7 | — | 0580-boot.js |
| addKeyHint | 34187 | 4 | — | 0580-boot.js |
| syncKeyHints | 34191 | 6 | — | 0580-boot.js |
| fitKeyHints | 34199 | 13 | — | 0580-boot.js |
| applyTheme | 34213 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 34244 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 34268 | 20 | — | 0580-boot.js |
| chooseLanguage | 34291 | 5 | — | 0580-boot.js |
| langAutoLabel | 34297 | 5 | — | 0580-boot.js |
| langAutoNote | 34302 | 1 | — | 0580-boot.js |
| setLanguage | 34303 | 25 | — | 0580-boot.js |
| boot | 34352 | 28 | — | 0580-boot.js |
| startupMark | 34385 | 8 | — | 0580-boot.js |
| startEngine | 34393 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
