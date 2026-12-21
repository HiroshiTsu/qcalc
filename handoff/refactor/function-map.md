# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,321、ページの関数の一番上の関数 1,550、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 21967 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29591 | 700 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28700 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23340 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21711 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4890 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26560 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24757 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15567 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 32981 | 202 | settings | 0520-settings.js |
| liquidPaint | 20797 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 23977 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8468 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 31259 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 19791 | 177 | 3D plot | 0300-3d-plot-2.js |
| openPlot | 12810 | 174 | sliders (1.15.0) | 0190-sliders.js |
| build3d | 18130 | 174 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15790 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| compute3d | 18887 | 161 | 3D plot | 0290-3d-plot-1.js |
| liquidMesh | 20589 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30291 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28306 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 25062 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31017 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16353 | 141 | volume (3D graph) | 0260-volume.js |
| applyHistEdit | 10674 | 139 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| buildRevolution | 15314 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15070 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13446 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20263 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10822 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1365 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2355 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26790 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1263 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10201 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1372 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1861 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2096 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25234 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7625 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2320 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25362 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28579 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1369 | 45 | 2 | keepLine, releaseKept |
| histSel | 1345 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1374 | 7 | 2 | liveCell, liveCellOff |
| page | 1656 | 7 | 2 | setPage, settingsChanged |
| sugData | 11699 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 34949 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1345 | 4 | 2 | closeNews, showNews |
| memory | 1347 | 4 | 2 | memAdd, memOp |
| fromBand | 1375 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 448 | 3 | 2 | ansAgain, ansBack |
| committing | 4867 | 3 | 2 | commit, commitWork |
| stopping | 4867 | 3 | 2 | commit, commitWork |
| skinTip | 35014 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1345 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1374 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1445 | 2 | 2 | autoFold, foldKeys |
| refitT | 569 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 633 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1345 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1373 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4867 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11161 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11699 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11699 | 1 | 2 | keepLine, updateSuggest |
| histImport | 33766 | 1 | 2 | clearHistImport, importHistory |
| S | 601 | 79 | 1 | openSettings |
| NF | 672 | 45 | 1 | applyNumFmt |
| commaMode | 672 | 36 | 1 | applyNumFmt |
| engineReady | 2922 | 11 | 1 | startEngine |
| ansNos | 1280 | 8 | 1 | setAnsNos |
| PRO | 856 | 6 | 1 | proChanged |
| keysFolded | 1905 | 6 | 1 | foldKeys |
| dualKeys | 1861 | 5 | 1 | applyDualKeys |
| histTouching | 1388 | 4 | 1 | histTouchEnd |
| rpnKeys | 1814 | 4 | 1 | buildKeypad |
| digitsSeen | 26007 | 4 | 1 | digitsMark |
| histReveal | 1378 | 3 | 1 | revealHistLine |
| pinch | 1505 | 3 | 1 | bindPinch |
| olderJob | 7625 | 3 | 1 | renderHistory |
| engineName | 33282 | 3 | 1 | startEngine |
| toastTimer | 289 | 2 | 1 | toast |
| ansFromPage | 458 | 2 | 1 | setAnsFromPage |
| liveRes | 1373 | 2 | 1 | showPreview |
| progEl | 2033 | 2 | 1 | progBand |
| previewTimer | 2922 | 2 | 1 | exprChanged |
| busyTimer | 4867 | 2 | 1 | commitWork |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 274 | 1 | — | 0020-helpers.js |
| trf | 277 | 1 | — | 0020-helpers.js |
| debounce | 282 | 1 | — | 0020-helpers.js |
| vibrate | 283 | 1 | — | 0020-helpers.js |
| own | 287 | 1 | — | 0020-helpers.js |
| toast | 292 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 305 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 310 | 4 | — | 0020-helpers.js |
| copyText | 316 | 4 | — | 0020-helpers.js |
| openUrl | 320 | 4 | — | 0020-helpers.js |
| manualLang | 334 | 1 | — | 0020-helpers.js |
| manualUrl | 335 | 1 | — | 0020-helpers.js |
| manualPdf | 336 | 1 | — | 0020-helpers.js |
| loadManual | 337 | 11 | — | 0020-helpers.js |
| openManualWeb | 349 | 4 | — | 0020-helpers.js |
| openManual | 354 | 13 | — | 0020-helpers.js |
| renderManual | 367 | 32 | — | 0020-helpers.js |
| manualGo | 399 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 464 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 547 | 1 | — | 0040-settings.js |
| clampText | 548 | 1 | — | 0040-settings.js |
| textFactor | 549 | 1 | — | 0040-settings.js |
| textScale | 550 | 1 | — | 0040-settings.js |
| histScale | 551 | 1 | — | 0040-settings.js |
| wrapMode | 559 | 1 | — | 0040-settings.js |
| wrapChars | 560 | 1 | — | 0040-settings.js |
| applyWrap | 561 | 5 | — | 0040-settings.js |
| applyTextSize | 570 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 586 | 5 | refitT | 0040-settings.js |
| setTextFactor | 593 | 8 | — | 0040-settings.js |
| saveSettings | 634 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 654 | 4 | — | 0050-number-format.js |
| localeFormat | 661 | 11 | — | 0050-number-format.js |
| groupLike | 679 | 14 | — | 0050-number-format.js |
| applyNumFmt | 694 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 713 | 13 | — | 0050-number-format.js |
| isDigit | 726 | 1 | — | 0050-number-format.js |
| ungroupDots | 732 | 4 | — | 0050-number-format.js |
| toInternal | 736 | 10 | — | 0050-number-format.js |
| toDisplay | 747 | 8 | — | 0050-number-format.js |
| mathSource | 758 | 13 | — | 0050-number-format.js |
| commaMath | 772 | 17 | — | 0050-number-format.js |
| decSign | 790 | 1 | — | 0050-number-format.js |
| digitSpaces | 798 | 19 | — | 0050-number-format.js |
| formatProblem | 818 | 26 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 857 | 8 | — | 0060-pro.js |
| proOffered | 865 | 1 | — | 0060-pro.js |
| hasPro | 866 | 1 | — | 0060-pro.js |
| proGate | 937 | 6 | — | 0060-pro.js |
| maxPrecision | 943 | 1 | — | 0060-pro.js |
| try3dLeft | 953 | 4 | — | 0060-pro.js |
| can3d | 957 | 1 | — | 0060-pro.js |
| may3d | 959 | 1 | — | 0060-pro.js |
| open3dOk | 961 | 6 | — | 0060-pro.js |
| startTry3d | 967 | 6 | — | 0060-pro.js |
| endTry3d | 974 | 7 | — | 0060-pro.js |
| showTry3d | 981 | 1 | — | 0060-pro.js |
| trycadLeft | 986 | 1 | — | 0060-pro.js |
| trycadMark | 990 | 1 | — | 0060-pro.js |
| trycadWasOn | 991 | 1 | — | 0060-pro.js |
| cadOk | 992 | 12 | — | 0060-pro.js |
| endTrycad | 1004 | 6 | — | 0060-pro.js |
| left3d | 1012 | 6 | — | 0060-pro.js |
| reviewApi | 1042 | 4 | — | 0060-pro.js |
| reviewRec | 1046 | 1 | — | 0060-pro.js |
| installTime | 1054 | 6 | — | 0060-pro.js |
| reviewWhy | 1061 | 17 | — | 0060-pro.js |
| reviewMoment | 1079 | 6 | — | 0060-pro.js |
| askReview | 1085 | 6 | — | 0060-pro.js |
| reviewNote | 1091 | 1 | — | 0060-pro.js |
| noteUse | 1097 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1102 | 8 | — | 0060-pro.js |
| reviewDone | 1111 | 7 | — | 0060-pro.js |
| decimalsOnly | 1125 | 1 | — | 0060-pro.js |
| optsFor | 1126 | 4 | — | 0060-pro.js |
| addNotes | 1133 | 4 | — | 0060-pro.js |
| exactBeside | 1140 | 4 | — | 0060-pro.js |
| plainerForms | 1144 | 16 | — | 0060-pro.js |
| engineOpts | 1160 | 7 | — | 0060-pro.js |
| timeLimit | 1170 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1188 | 14 | — | 0070-history.js |
| histLineCheck | 1228 | 16 | — | 0070-history.js |
| validAnsNo | 1244 | 1 | — | 0070-history.js |
| histNoOf | 1262 | 1 | — | 0070-history.js |
| numberLines | 1265 | 6 | histNo | 0070-history.js |
| ansSkip | 1279 | 1 | — | 0070-history.js |
| setAnsNos | 1288 | 4 | ansNos | 0070-history.js |
| ansOf | 1294 | 13 | — | 0070-history.js |
| ansFollowHistory | 1309 | 12 | — | 0070-history.js |
| ansNowIndex | 1322 | 6 | — | 0070-history.js |
| saveHistoryNow | 1335 | 1 | — | 0070-history.js |
| trimHistory | 1338 | 6 | — | 0070-history.js |
| clip | 1350 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1399 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1405 | 1 | — | 0080-elements-1.js |
| histUser | 1406 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1407 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1433 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1448 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1459 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1481 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1487 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1506 | 1 | — | 0080-elements-1.js |
| pinchApply | 1509 | 9 | — | 0080-elements-1.js |
| freezeLong | 1522 | 9 | — | 0080-elements-1.js |
| thawLong | 1531 | 1 | — | 0080-elements-1.js |
| bindPinch | 1532 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1642 | 1 | — | 0080-elements-1.js |
| makeKey | 1681 | 44 | — | 0080-elements-1.js |
| bindPress | 1728 | 26 | — | 0080-elements-1.js |
| openVarPop | 1757 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1771 | 1 | — | 0080-elements-1.js |
| symPage | 1775 | 22 | — | 0080-elements-1.js |
| symFields | 1798 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1815 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 1863 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 1886 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 1887 | 12 | — | 0080-elements-1.js |
| foldKeys | 1906 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 1922 | 35 | — | 0080-elements-1.js |
| setPage | 1957 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 1970 | 13 | — | 0080-elements-1.js |
| updateToolbar | 1983 | 9 | — | 0080-elements-1.js |
| progOn | 2003 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2004 | 4 | — | 0080-elements-1.js |
| progType | 2009 | 7 | — | 0080-elements-1.js |
| progInt | 2017 | 5 | — | 0080-elements-1.js |
| progParts | 2022 | 11 | — | 0080-elements-1.js |
| progBand | 2034 | 10 | progEl | 0080-elements-1.js |
| progSave | 2044 | 1 | — | 0080-elements-1.js |
| rpnClean | 2060 | 9 | — | 0080-elements-1.js |
| rpnItem | 2070 | 8 | — | 0080-elements-1.js |
| rpnLine | 2079 | 1 | — | 0080-elements-1.js |
| rpnFill | 2081 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2088 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2095 | 1 | — | 0080-elements-1.js |
| rpnSave | 2097 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2098 | 1 | — | 0080-elements-1.js |
| rpnKey | 2102 | 7 | — | 0080-elements-1.js |
| rpnArg | 2112 | 14 | — | 0080-elements-1.js |
| rpnWork | 2129 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2139 | 1 | — | 0080-elements-1.js |
| rpnTake | 2140 | 15 | — | 0080-elements-1.js |
| rpnOp | 2155 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2180 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2191 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2202 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2208 | 7 | — | 0080-elements-1.js |
| rpnShown | 2219 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2232 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2263 | 6 | — | 0080-elements-1.js |
| progRefresh | 2270 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2275 | 37 | progSeq | 0080-elements-1.js |
| offerUndo | 2321 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2326 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2344 | 8 | — | 0080-elements-1.js |
| tgt | 2356 | 1 | — | 0080-elements-1.js |
| targetChanged | 2357 | 1 | — | 0080-elements-1.js |
| boxSelected | 2359 | 1 | — | 0080-elements-1.js |
| insert | 2360 | 32 | — | 0080-elements-1.js |
| naturalKey | 2397 | 17 | — | 0080-elements-1.js |
| naturalMove | 2416 | 11 | — | 0080-elements-1.js |
| mlOn | 2434 | 1 | — | 0080-elements-1.js |
| mlLoad | 2435 | 10 | — | 0080-elements-1.js |
| mlSetup | 2446 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2475 | 1 | — | 0080-elements-1.js |
| mlFromField | 2478 | 12 | — | 0080-elements-1.js |
| mlChanged | 2491 | 12 | — | 0080-elements-1.js |
| mlTidy | 2506 | 5 | — | 0080-elements-1.js |
| mlWords | 2512 | 5 | — | 0080-elements-1.js |
| mlTeX | 2522 | 15 | — | 0080-elements-1.js |
| mlInsert | 2538 | 11 | — | 0080-elements-1.js |
| mlAction | 2550 | 9 | — | 0080-elements-1.js |
| action | 2559 | 88 | — | 0080-elements-1.js |
| toggleKeyboard | 2648 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2766 | 14 | — | 0080-elements-1.js |
| autosize | 2780 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2802 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2809 | 15 | — | 0080-elements-1.js |
| revealX | 2824 | 15 | — | 0080-elements-1.js |
| focusExpr | 2839 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 2857 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 2889 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 2905 | 7 | — | 0090-elements-2.js |
| normalizeField | 2912 | 7 | — | 0090-elements-2.js |
| noteField | 2929 | 9 | — | 0090-elements-2.js |
| stepField | 2938 | 13 | — | 0090-elements-2.js |
| syncTyping | 2953 | 1 | — | 0090-elements-2.js |
| exprChanged | 2954 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 2975 | 1 | — | 0090-elements-2.js |
| updateMathView | 2979 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3009 | 8 | — | 0090-elements-2.js |
| mathMarks | 3020 | 9 | — | 0090-elements-2.js |
| naturalSource | 3032 | 8 | — | 0090-elements-2.js |
| revealAt | 3040 | 10 | — | 0090-elements-2.js |
| revealIn | 3051 | 5 | — | 0090-elements-2.js |
| inputNotes | 3085 | 72 | — | 0090-elements-2.js |
| withNotes | 3158 | 10 | — | 0090-elements-2.js |
| previewFor | 3170 | 25 | — | 0090-elements-2.js |
| runPreview | 3195 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3232 | 16 | — | 0090-elements-2.js |
| shownText | 3249 | 6 | — | 0090-elements-2.js |
| displayResult | 3255 | 6 | — | 0090-elements-2.js |
| copyResultText | 3263 | 5 | — | 0090-elements-2.js |
| latexOf | 3271 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3305 | 20 | — | 0090-elements-2.js |
| ungroupText | 3327 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3333 | 4 | — | 0090-elements-2.js |
| resultText | 3337 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3348 | 40 | — | 0090-elements-2.js |
| supText | 3401 | 1 | — | 0090-elements-2.js |
| topApprox | 3403 | 13 | — | 0090-elements-2.js |
| resultLines | 3417 | 7 | — | 0090-elements-2.js |
| hasUnits | 3425 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3430 | 7 | — | 0090-elements-2.js |
| numberNodes | 3440 | 41 | — | 0090-elements-2.js |
| plainInto | 3482 | 13 | — | 0090-elements-2.js |
| groupText | 3501 | 14 | — | 0090-elements-2.js |
| mathWords | 3519 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3583 | 8 | — | 0090-elements-2.js |
| mjLoad | 3597 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3617 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3654 | 7 | — | 0090-elements-2.js |
| showResult | 3661 | 20 | — | 0090-elements-2.js |
| fitLines | 3683 | 27 | — | 0090-elements-2.js |
| mathResult | 3716 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3856 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3857 | 6 | — | 0090-elements-2.js |
| endsOpen | 3864 | 1 | — | 0090-elements-2.js |
| localMessage | 3865 | 13 | — | 0090-elements-2.js |
| sayable | 3886 | 1 | — | 0090-elements-2.js |
| POLE | 3887 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 3888 | 1 | — | 0090-elements-2.js |
| typedCall | 3890 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 3901 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 3914 | 1 | — | 0100-giac-1.js |
| casKind | 3915 | 15 | — | 0100-giac-1.js |
| casRuleForm | 3934 | 11 | — | 0100-giac-1.js |
| casUnsolved | 3946 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 3956 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 3966 | 10 | — | 0100-giac-1.js |
| casHint | 3978 | 13 | — | 0100-giac-1.js |
| casLoad | 3994 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 3998 | 9 | — | 0100-giac-1.js |
| casFailText | 4009 | 1 | — | 0100-giac-1.js |
| casPlain | 4016 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4017 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4022 | 6 | — | 0100-giac-1.js |
| casSame | 4029 | 5 | — | 0100-giac-1.js |
| casNum | 4050 | 6 | — | 0100-giac-1.js |
| casClose | 4058 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4063 | 1 | — | 0100-giac-1.js |
| listOf | 4064 | 1 | — | 0100-giac-1.js |
| casCheck | 4065 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4173 | 5 | — | 0100-giac-1.js |
| casDefinite | 4183 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4235 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4267 | 23 | — | 0100-giac-1.js |
| topSplit | 4291 | 9 | — | 0100-giac-1.js |
| casAngled | 4306 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4312 | 12 | — | 0100-giac-1.js |
| casTry | 4324 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4459 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4478 | 65 | — | 0100-giac-1.js |
| topArgs | 4544 | 10 | — | 0100-giac-1.js |
| engineForm | 4558 | 77 | — | 0100-giac-1.js |
| exactAgain | 4646 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4657 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4694 | 15 | — | 0100-giac-1.js |
| quantityName | 4709 | 1 | — | 0100-giac-1.js |
| dimText | 4711 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4723 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4728 | 25 | — | 0100-giac-1.js |
| showPreview | 4761 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4773 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4774 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4775 | 36 | — | 0100-giac-1.js |
| inchHint | 4814 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4825 | 1 | — | 0100-giac-1.js |
| symbolNote | 4828 | 20 | — | 0100-giac-1.js |
| inchNote | 4848 | 11 | — | 0100-giac-1.js |
| cutMessage | 4860 | 6 | — | 0100-giac-1.js |
| commit | 4878 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 4890 | 250 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5155 | 1 | — | 0100-giac-1.js |
| keptStale | 5156 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5158 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5162 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5169 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 5213 | 19 | — | 0100-giac-1.js |
| releaseKept | 5234 | 31 | kept | 0100-giac-1.js |
| keptCut | 5270 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5318 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5341 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5351 | 16 | — | 0100-giac-1.js |
| definitionMade | 5367 | 27 | — | 0100-giac-1.js |
| setInput | 5394 | 8 | — | 0100-giac-1.js |
| ansResolved | 5408 | 13 | — | 0110-giac-2.js |
| ansAgain | 5426 | 22 | ansLater | 0110-giac-2.js |
| announce | 5471 | 7 | — | 0110-giac-2.js |
| formBoxes | 5504 | 1 | — | 0110-giac-2.js |
| cfRow | 5506 | 1 | — | 0110-giac-2.js |
| cfCol | 5507 | 1 | — | 0110-giac-2.js |
| cfOp | 5508 | 1 | — | 0110-giac-2.js |
| cfBig | 5509 | 1 | — | 0110-giac-2.js |
| cfT | 5510 | 1 | — | 0110-giac-2.js |
| cfLbl | 5511 | 1 | — | 0110-giac-2.js |
| textWidth | 5611 | 1 | — | 0110-giac-2.js |
| cfTeX | 5613 | 1 | — | 0110-giac-2.js |
| renderTeX | 5614 | 4 | — | 0110-giac-2.js |
| scanBox | 5622 | 11 | — | 0110-giac-2.js |
| boxText | 5634 | 5 | — | 0110-giac-2.js |
| isName | 5639 | 1 | — | 0110-giac-2.js |
| asUnknown | 5642 | 5 | — | 0110-giac-2.js |
| formUnknown | 5650 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5652 | 9 | — | 0110-giac-2.js |
| formVar | 5662 | 5 | — | 0110-giac-2.js |
| formValue | 5667 | 10 | — | 0110-giac-2.js |
| eqNames | 5678 | 4 | — | 0110-giac-2.js |
| countEq | 5682 | 1 | — | 0110-giac-2.js |
| formProblems | 5684 | 36 | — | 0110-giac-2.js |
| formMissing | 5721 | 9 | — | 0110-giac-2.js |
| openForm | 5731 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5852 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 5914 | 24 | — | 0110-giac-2.js |
| matrixLayout | 5938 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 5988 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 5992 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6027 | 7 | — | 0110-giac-2.js |
| showCellPos | 6034 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6039 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6067 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6077 | 1 | — | 0110-giac-2.js |
| buildEquations | 6078 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6112 | 2 | — | 0110-giac-2.js |
| removeEquation | 6114 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6125 | 6 | — | 0110-giac-2.js |
| eqSide | 6132 | 5 | — | 0110-giac-2.js |
| solveExpr | 6137 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6151 | 4 | — | 0110-giac-2.js |
| closeForm | 6155 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6167 | 4 | — | 0110-giac-2.js |
| focusBox | 6174 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6183 | 11 | — | 0110-giac-2.js |
| formEnter | 6197 | 17 | — | 0110-giac-2.js |
| formChanged | 6214 | 63 | — | 0110-giac-2.js |
| revealResult | 6281 | 14 | — | 0110-giac-2.js |
| formInsert | 6296 | 17 | — | 0110-giac-2.js |
| formCalculate | 6313 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6338 | 8 | — | 0110-giac-2.js |
| formRestore | 6346 | 8 | — | 0110-giac-2.js |
| formRemember | 6355 | 19 | — | 0110-giac-2.js |
| keepDraft | 6377 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6382 | 5 | — | 0110-giac-2.js |
| formStep | 6388 | 14 | — | 0110-giac-2.js |
| formClear | 6402 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6413 | 23 | — | 0110-giac-2.js |
| matrixCells | 6437 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6447 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6460 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6477 | 7 | — | 0110-giac-2.js |
| pasteValue | 6486 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6494 | 10 | — | 0110-giac-2.js |
| pastedValues | 6505 | 11 | — | 0110-giac-2.js |
| pasteText | 6518 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6524 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6591 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6600 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6629 | 27 | — | 0110-giac-2.js |
| parseBlock | 6656 | 17 | — | 0110-giac-2.js |
| formPaste | 6673 | 42 | — | 0110-giac-2.js |
| splitTop | 6717 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6728 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6771 | 8 | — | 0110-giac-2.js |
| hasX | 6785 | 1 | — | 0110-giac-2.js |
| hasVar | 6786 | 1 | — | 0110-giac-2.js |
| r6 | 6787 | 1 | — | 0110-giac-2.js |
| eqVars | 6788 | 4 | — | 0110-giac-2.js |
| formGraphable | 6792 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6812 | 11 | — | 0110-giac-2.js |
| around | 6823 | 1 | — | 0110-giac-2.js |
| pairText | 6824 | 1 | — | 0110-giac-2.js |
| formGraph | 6825 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 6909 | 11 | — | 0120-giac-3.js |
| plotSystem | 6921 | 15 | — | 0120-giac-3.js |
| matrixRows | 6947 | 15 | — | 0120-giac-3.js |
| graphRoute | 6962 | 32 | — | 0120-giac-3.js |
| graphOf | 6994 | 23 | — | 0120-giac-3.js |
| graphLabel | 7018 | 2 | — | 0120-giac-3.js |
| plottable | 7025 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7034 | 1 | — | 0120-giac-3.js |
| beforeClose | 7036 | 4 | — | 0120-giac-3.js |
| selectBox | 7042 | 17 | — | 0120-giac-3.js |
| firstPart | 7061 | 5 | — | 0120-giac-3.js |
| referenceParts | 7077 | 5 | — | 0120-giac-3.js |
| referenceText | 7082 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7083 | 1 | — | 0120-giac-3.js |
| lineRefs | 7084 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7085 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7107 | 18 | — | 0120-giac-3.js |
| insertText | 7128 | 7 | — | 0120-giac-3.js |
| wrapValue | 7135 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7149 | 7 | — | 0120-giac-3.js |
| roundHowText | 7157 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7163 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7188 | 4 | — | 0120-giac-3.js |
| halfUlp | 7193 | 5 | — | 0120-giac-3.js |
| keptValue | 7205 | 7 | — | 0120-giac-3.js |
| applyUnc | 7214 | 10 | — | 0120-giac-3.js |
| settlePM | 7228 | 1 | — | 0120-giac-3.js |
| settleUnc | 7233 | 21 | — | 0120-giac-3.js |
| pmRight | 7272 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7273 | 1 | — | 0120-giac-3.js |
| lossKind | 7274 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7289 | 1 | — | 0120-giac-3.js |
| lossFound | 7292 | 17 | — | 0120-giac-3.js |
| settleLoss | 7311 | 31 | — | 0120-giac-3.js |
| lossPreview | 7344 | 6 | — | 0120-giac-3.js |
| decParts | 7352 | 6 | — | 0120-giac-3.js |
| sigDigits | 7359 | 1 | — | 0120-giac-3.js |
| roundSig | 7361 | 12 | — | 0120-giac-3.js |
| decAgree | 7374 | 7 | — | 0120-giac-3.js |
| curPrecision | 7382 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7386 | 1 | — | 0120-giac-3.js |
| ansBack | 7402 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7421 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7424 | 1 | — | 0120-giac-3.js |
| bigTried | 7425 | 1 | — | 0120-giac-3.js |
| hpGet | 7426 | 1 | — | 0120-giac-3.js |
| selUnc | 7430 | 5 | — | 0120-giac-3.js |
| lineUsable | 7436 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7438 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7442 | 5 | — | 0120-giac-3.js |
| refApprox | 7448 | 10 | — | 0120-giac-3.js |
| refineRefs | 7462 | 23 | — | 0120-giac-3.js |
| lineAgain | 7488 | 1 | — | 0120-giac-3.js |
| bigExact | 7489 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7531 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7543 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7549 | 4 | — | 0120-giac-3.js |
| insertResult | 7554 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7592 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7601 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7603 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7609 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7610 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7618 | 1 | — | 0120-giac-3.js |
| renderHistory | 7626 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7665 | 4 | — | 0120-giac-3.js |
| drawOlder | 7669 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7684 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7688 | 12 | — | 0120-giac-3.js |
| historyItem | 7701 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7764 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7790 | 16 | — | 0120-giac-3.js |
| oneItems | 7811 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7812 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7813 | 11 | — | 0120-giac-3.js |
| oneLines | 7824 | 14 | — | 0120-giac-3.js |
| edgeFade | 7840 | 6 | — | 0120-giac-3.js |
| fadeSel | 7850 | 1 | — | 0120-giac-3.js |
| fadesIn | 7851 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7864 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7873 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7899 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 7950 | 1 | — | 0120-giac-3.js |
| lineFsApply | 7951 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 7959 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 7993 | 89 | — | 0120-giac-3.js |
| functionOfX | 8085 | 8 | — | 0120-giac-3.js |
| outerParens | 8094 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8113 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8172 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8182 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8192 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8205 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8209 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8221 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8232 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8235 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8255 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8261 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8262 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8269 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8296 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8316 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8426 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8468 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8657 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8722 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8754 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8774 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9886 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9898 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 9921 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 9924 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 9928 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 9945 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 9946 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 9958 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 9969 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10031 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10070 | 114 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 10185 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10227 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10234 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10235 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10248 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10249 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10250 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10256 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10282 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10290 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10356 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10398 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10407 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10416 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10425 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10435 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10449 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10465 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10470 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10482 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10483 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10484 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10485 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10489 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10492 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10503 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10504 | 11 | — | 0150-a-line-of-the.js |
| editRefs | 10519 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10533 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10534 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10536 | 30 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10571 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10587 | 12 | — | 0150-a-line-of-the.js |
| isAnsNow | 10602 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10603 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10614 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10627 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10661 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10674 | 139 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10814 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10823 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10840 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10849 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10870 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10876 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10897 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10903 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10913 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 10928 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 10960 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 10965 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11004 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11023 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11067 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11134 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11142 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11162 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11167 | 14 | — | 0160-examples.js |
| runStarter | 11181 | 6 | nextOpts | 0160-examples.js |
| useExample | 11329 | 5 | — | 0160-examples.js |
| openExamples | 11334 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11368 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11403 | 7 | — | 0170-catalogs.js |
| catName | 11447 | 1 | — | 0170-catalogs.js |
| openCatalog | 11566 | 73 | — | 0170-catalogs.js |
| catalogRow | 11639 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11672 | 11 | — | 0170-catalogs.js |
| useItem | 11683 | 5 | — | 0170-catalogs.js |
| unitText | 11725 | 5 | — | 0170-catalogs.js |
| loadSugData | 11730 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11737 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11765 | 11 | — | 0170-catalogs.js |
| lookupUnit | 11776 | 15 | — | 0170-catalogs.js |
| unitsIn | 11793 | 14 | — | 0170-catalogs.js |
| unitNote | 11807 | 1 | — | 0170-catalogs.js |
| conversionChips | 11809 | 13 | — | 0170-catalogs.js |
| nameChips | 11824 | 40 | — | 0170-catalogs.js |
| unitCategory | 11865 | 4 | — | 0170-catalogs.js |
| showSuggest | 11869 | 11 | — | 0170-catalogs.js |
| applySuggest | 11881 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 11902 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 11942 | 62 | — | 0170-catalogs.js |
| argContext | 12009 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12027 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12062 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12090 | 1 | — | 0180-plot.js |
| topParts | 12092 | 12 | — | 0180-plot.js |
| topEquals | 12105 | 9 | — | 0180-plot.js |
| lineItems | 12117 | 28 | — | 0180-plot.js |
| equal2dKey | 12149 | 1 | — | 0180-plot.js |
| equal2dFor | 12150 | 9 | — | 0180-plot.js |
| plotItems | 12159 | 7 | — | 0180-plot.js |
| boxKind | 12167 | 1 | — | 0180-plot.js |
| tRange | 12169 | 1 | — | 0180-plot.js |
| sampleCurve | 12171 | 27 | — | 0180-plot.js |
| marchCells | 12200 | 48 | — | 0180-plot.js |
| gridAxis | 12248 | 1 | — | 0180-plot.js |
| computeImplicit | 12250 | 45 | — | 0180-plot.js |
| implicitWindow | 12296 | 8 | — | 0180-plot.js |
| shownExpr | 12307 | 1 | — | 0180-plot.js |
| setItems | 12308 | 25 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12345 | 1 | — | 0190-sliders.js |
| sliderLetters | 12347 | 13 | — | 0190-sliders.js |
| withSliders | 12361 | 4 | — | 0190-sliders.js |
| sliderOf | 12368 | 9 | — | 0190-sliders.js |
| sliderSet | 12377 | 5 | — | 0190-sliders.js |
| sliderNum | 12383 | 5 | — | 0190-sliders.js |
| sliderValues | 12388 | 5 | — | 0190-sliders.js |
| sliderShown | 12393 | 1 | — | 0190-sliders.js |
| sliderBox | 12396 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12522 | 22 | — | 0190-sliders.js |
| sliderGif | 12546 | 39 | — | 0190-sliders.js |
| frameWithBand | 12586 | 12 | — | 0190-sliders.js |
| closedCurve | 12600 | 6 | — | 0190-sliders.js |
| selfCrossings | 12612 | 35 | — | 0190-sliders.js |
| crossesItself | 12647 | 38 | — | 0190-sliders.js |
| overlapShare | 12688 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12724 | 1 | — | 0190-sliders.js |
| curveValue | 12725 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12739 | 23 | — | 0190-sliders.js |
| computeCurves | 12762 | 9 | — | 0190-sliders.js |
| curvesBox | 12772 | 8 | — | 0190-sliders.js |
| drawCurves | 12780 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12800 | 10 | — | 0190-sliders.js |
| openPlot | 12810 | 174 | — | 0190-sliders.js |
| openPlotWith | 12992 | 30 | — | 0190-sliders.js |
| askEngine | 13028 | 4 | — | 0190-sliders.js |
| numValue | 13036 | 4 | — | 0190-sliders.js |
| exactText | 13041 | 4 | — | 0190-sliders.js |
| applyPending | 13046 | 35 | — | 0190-sliders.js |
| compute | 13081 | 84 | — | 0190-sliders.js |
| autoView | 13165 | 50 | — | 0190-sliders.js |
| ctlRoom | 13216 | 4 | — | 0190-sliders.js |
| withoutRoom | 13221 | 5 | — | 0190-sliders.js |
| gifRoom | 13227 | 5 | — | 0190-sliders.js |
| niceStep | 13232 | 6 | — | 0190-sliders.js |
| engineNum | 13239 | 3 | — | 0190-sliders.js |
| fmt | 13243 | 7 | — | 0190-sliders.js |
| gridValues | 13252 | 8 | — | 0190-sliders.js |
| viewOk | 13261 | 4 | — | 0190-sliders.js |
| draw | 13265 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13376 | 27 | — | 0190-sliders.js |
| shortValue | 13405 | 10 | — | 0190-sliders.js |
| zoom | 13415 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13446 | 134 | — | 0190-sliders.js |
| showPoint | 13580 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13606 | 42 | — | 0200-calculus-in-the-2d.js |
| measRound | 13652 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13653 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13658 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13674 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13678 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13679 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13694 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13720 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13727 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13742 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13783 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13787 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13788 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13790 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13799 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13810 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13821 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13832 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13856 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13869 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 13890 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 13897 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 13904 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 13923 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 13941 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 13943 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 13956 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 13983 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 13985 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 13990 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14003 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14011 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14013 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14032 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14055 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14061 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14068 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14087 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14113 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14125 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14138 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14145 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14146 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14148 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14149 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14155 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14172 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14199 | 61 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14266 | 56 | — | 0230-area.js |
| syncAreaBox | 14323 | 8 | — | 0230-area.js |
| setAreaOpen | 14333 | 11 | — | 0230-area.js |
| revToggled | 14346 | 11 | — | 0230-area.js |
| revFailed | 14365 | 6 | — | 0230-area.js |
| revLit | 14371 | 1 | — | 0230-area.js |
| revTo3d | 14372 | 25 | — | 0230-area.js |
| revHint | 14399 | 5 | — | 0230-area.js |
| revReady | 14406 | 7 | — | 0230-area.js |
| buildShapes | 14417 | 27 | — | 0230-area.js |
| buildShapes2d | 14444 | 1 | — | 0230-area.js |
| drawShape2d | 14447 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14458 | 19 | — | 0230-area.js |
| areaG | 14477 | 1 | — | 0230-area.js |
| areaTyped | 14481 | 1 | — | 0230-area.js |
| areaPairChanged | 14482 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14549 | 16 | — | 0230-area.js |
| findCrossings | 14567 | 32 | — | 0230-area.js |
| niceNumber | 14601 | 14 | — | 0230-area.js |
| short | 14615 | 1 | — | 0230-area.js |
| numberPart | 14617 | 4 | — | 0230-area.js |
| splitRoots | 14622 | 8 | — | 0230-area.js |
| computeArea | 14633 | 9 | — | 0230-area.js |
| areaKey | 14643 | 4 | — | 0230-area.js |
| showAreaMode | 14647 | 7 | — | 0230-area.js |
| setAreaMode | 14654 | 11 | — | 0230-area.js |
| revealArea | 14666 | 9 | — | 0230-area.js |
| computeAreaOnly | 14676 | 72 | — | 0230-area.js |
| numberPartVec | 14748 | 1 | — | 0230-area.js |
| seriesY | 14751 | 11 | — | 0230-area.js |
| drawArea | 14762 | 88 | — | 0230-area.js |
| fmtK | 14851 | 5 | — | 0230-area.js |
| revState | 14857 | 4 | — | 0230-area.js |
| revUndoable | 14861 | 12 | — | 0230-area.js |
| revRestore | 14873 | 7 | — | 0230-area.js |
| revOpen | 14881 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 14900 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 14901 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 14903 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 14906 | 8 | — | 0240-solids-of-revolution.js |
| revAt | 14915 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 14918 | 8 | — | 0240-solids-of-revolution.js |
| revCuts | 14930 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 14964 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 14971 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 14979 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 14999 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15009 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15013 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15068 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15070 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15208 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15235 | 76 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15314 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15456 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15488 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15501 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15517 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15518 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15520 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15532 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15545 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15552 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15556 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15567 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15773 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15790 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 15956 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 15974 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 15977 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16001 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16021 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16028 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16053 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16066 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16132 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16245 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16280 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16293 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16322 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16344 | 1 | — | 0260-volume.js |
| shapeTo3d | 16346 | 7 | — | 0260-volume.js |
| buildVolume3d | 16353 | 141 | — | 0260-volume.js |
| volumeAuto | 16496 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16508 | 5 | — | 0260-volume.js |
| drawSphere | 16515 | 25 | — | 0260-volume.js |
| clearVolume | 16541 | 8 | — | 0260-volume.js |
| setVolumeShade | 16551 | 14 | — | 0260-volume.js |
| solidNow | 16573 | 7 | — | 0260-volume.js |
| showSolidValues | 16580 | 17 | — | 0260-volume.js |
| solidRefresh | 16598 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16603 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16610 | 30 | — | 0260-volume.js |
| volumeSetup | 16641 | 10 | — | 0260-volume.js |
| realRegion | 16661 | 9 | — | 0260-volume.js |
| findRealRegion | 16670 | 58 | — | 0260-volume.js |
| signChanges | 16729 | 9 | — | 0260-volume.js |
| polar | 16738 | 1 | — | 0260-volume.js |
| regionExpr | 16741 | 6 | — | 0260-volume.js |
| regionNumeric | 16749 | 10 | — | 0260-volume.js |
| regionDigits | 16760 | 1 | — | 0260-volume.js |
| regionExact | 16766 | 1 | — | 0260-volume.js |
| regionIntegral | 16769 | 9 | — | 0260-volume.js |
| aboutValue | 16779 | 1 | — | 0260-volume.js |
| computeVolume | 16782 | 32 | — | 0260-volume.js |
| encOffer | 16817 | 9 | — | 0260-volume.js |
| computeSurface | 16828 | 64 | — | 0260-volume.js |
| encD | 16915 | 1 | — | 0260-volume.js |
| encGrid | 16917 | 5 | — | 0260-volume.js |
| encParts | 16923 | 22 | — | 0260-volume.js |
| encEdge | 16947 | 14 | — | 0260-volume.js |
| nearSimples | 16962 | 12 | — | 0260-volume.js |
| nearSimple | 16974 | 1 | — | 0260-volume.js |
| shiftSq | 16976 | 1 | — | 0260-volume.js |
| encValues | 16978 | 1 | — | 0260-volume.js |
| encRound | 16980 | 39 | — | 0260-volume.js |
| encRect | 17021 | 33 | — | 0260-volume.js |
| encSum | 17056 | 28 | — | 0260-volume.js |
| encNumeric | 17086 | 6 | — | 0260-volume.js |
| encText | 17093 | 12 | — | 0260-volume.js |
| encExpr | 17107 | 13 | — | 0260-volume.js |
| encIntegral | 17122 | 20 | — | 0260-volume.js |
| encRegion | 17145 | 34 | — | 0260-volume.js |
| computeEnclosed | 17180 | 72 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17269 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17270 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17284 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17301 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17303 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17402 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17474 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17491 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17491 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17493 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17500 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17515 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17523 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17529 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17563 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17573 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17584 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17668 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17674 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17692 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17765 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17767 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17776 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17801 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17832 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 17898 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 17918 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 17931 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 17942 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 17943 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 17949 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 17999 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18000 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18006 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18030 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18039 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18070 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18077 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18080 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18087 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18105 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18109 | 13 | — | 0290-3d-plot-1.js |
| viridis | 18124 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18129 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18130 | 174 | — | 0290-3d-plot-1.js |
| zRange3d | 18305 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18318 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18368 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18376 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18392 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18426 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18444 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18445 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18452 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18458 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18470 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18475 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18490 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18509 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18530 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18580 | 10 | — | 0290-3d-plot-1.js |
| labText | 18591 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18594 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18595 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18606 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18621 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18626 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18645 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18660 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18689 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18691 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18693 | 1 | — | 0290-3d-plot-1.js |
| digits | 18695 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18705 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18709 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18716 | 29 | — | 0290-3d-plot-1.js |
| digText | 18746 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18755 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18757 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18759 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18763 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18775 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18855 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 18864 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 18880 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 18887 | 161 | — | 0290-3d-plot-1.js |
| legend3d | 19051 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19078 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19107 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19128 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19140 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19153 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19166 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19226 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19229 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19258 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19336 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19367 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19409 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19455 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19462 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19468 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19477 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19482 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19488 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19489 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19490 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19494 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19495 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19496 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19504 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19556 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19580 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19637 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19667 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19698 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19722 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19729 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19784 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19791 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20002 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20021 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20064 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20067 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20068 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20070 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20074 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20080 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20195 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20243 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20263 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20398 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20411 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20468 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20589 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20754 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20797 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 20997 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21018 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21020 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21031 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21050 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21081 | 1 | — | 0310-3d-plot-3.js |
| pp | 21083 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21086 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21093 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21103 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21110 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21148 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21188 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21196 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21203 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21233 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21235 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21242 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21259 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21273 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21348 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21463 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21533 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21562 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21615 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21640 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21699 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21711 | 251 | — | 0310-3d-plot-3.js |
| modelData | 21963 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 21967 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22750 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22763 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22784 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22815 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23035 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23036 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23038 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23047 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23048 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23050 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23053 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23054 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23060 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23071 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23072 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23085 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23118 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23130 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23150 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23173 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23197 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23218 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23233 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23253 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23278 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23288 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23311 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23340 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 23862 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 23868 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 23870 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 23889 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 23947 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 23951 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 23957 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 23965 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 23977 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24177 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24180 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24183 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24184 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24185 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24211 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24218 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24230 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24239 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24259 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24282 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24288 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24292 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24311 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24349 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24393 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24427 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24429 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24430 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24436 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24438 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24450 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24463 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24475 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24486 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24505 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24518 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24540 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24547 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24559 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24564 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24609 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24637 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24652 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24689 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24757 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 24966 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 24991 | 14 | — | 0380-user-definitions.js |
| noteNames | 25006 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25022 | 26 | — | 0380-user-definitions.js |
| renameDef | 25052 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25061 | 1 | — | 0380-user-definitions.js |
| openDefs | 25062 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25209 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25217 | 15 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25235 | 9 | — | 0390-exchange-rates.js |
| openRates | 25244 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25278 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25288 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25289 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25298 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25309 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25319 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25363 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25383 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 25394 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25407 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25420 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25421 | 47 | selSeq | 0400-history-search-selection.js |
| answerNumber | 25471 | 12 | — | 0400-history-search-selection.js |
| valueNumber | 25484 | 5 | — | 0400-history-search-selection.js |
| numbersOf | 25491 | 12 | — | 0400-history-search-selection.js |
| selMore | 25503 | 61 | — | 0400-history-search-selection.js |
| numbersTo | 25565 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25570 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25581 | 5 | — | 0400-history-search-selection.js |
| tableAnswer | 25586 | 14 | — | 0400-history-search-selection.js |
| tableExpr | 25603 | 5 | — | 0400-history-search-selection.js |
| copySelectedTable | 25608 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25633 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25658 | 12 | — | 0410-memory-keys.js |
| showMemory | 25670 | 6 | — | 0410-memory-keys.js |
| memOp | 25682 | 17 | memory | 0410-memory-keys.js |
| memRecall | 25699 | 3 | — | 0410-memory-keys.js |
| memAdd | 25702 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 25752 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 25769 | 9 | — | 0420-what-is-new.js |
| newsOlder | 25779 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 25785 | 5 | — | 0420-what-is-new.js |
| closeNews | 25792 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25793 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 25838 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 25861 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 25862 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 25865 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 25876 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 25878 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 25907 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 25917 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 25922 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 25931 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 25981 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 25983 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 25999 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26008 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26016 | 9 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26033 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26055 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26073 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26082 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26099 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26102 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26108 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26117 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26127 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26138 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26161 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26182 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26183 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26197 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26203 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26209 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26224 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26328 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26335 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26363 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26369 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26378 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26385 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26394 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26399 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26404 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26405 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26406 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26415 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26420 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26431 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26438 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26462 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26465 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26482 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26513 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26520 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26523 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26526 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26530 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26541 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26560 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26775 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 26793 | 1 | — | 0440-everyday-calculations.js |
| csvText | 26795 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 26803 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 26806 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 26815 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 26822 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 26829 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 26857 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 26858 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 26862 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 26874 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 26888 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 26950 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 26983 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27072 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27085 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27118 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27181 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27183 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27219 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27226 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27228 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27229 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27231 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27231 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27232 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27234 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27236 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27237 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27240 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27244 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27244 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27246 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27247 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27248 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27250 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27252 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27265 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27271 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27274 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27275 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27279 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27340 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27350 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27360 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27463 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27538 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27588 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27661 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27701 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27706 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27712 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 27770 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27777 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27779 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 27799 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 27800 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 27801 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 27803 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 27806 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 27807 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 27853 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 27868 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 27872 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 27878 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 27884 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 27930 | 1 | — | 0450-conversion.js |
| fuelFrom | 27931 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 27934 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 27953 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 27955 | 5 | — | 0460-statistics-1.js |
| statNum | 27961 | 12 | — | 0460-statistics-1.js |
| statNumAll | 27976 | 5 | — | 0460-statistics-1.js |
| statVal | 27985 | 4 | — | 0460-statistics-1.js |
| statPlain | 27996 | 16 | — | 0460-statistics-1.js |
| statTextTo | 28017 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28029 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28040 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28053 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28060 | 4 | — | 0460-statistics-1.js |
| statMedian | 28070 | 1 | — | 0460-statistics-1.js |
| statSum | 28074 | 5 | — | 0460-statistics-1.js |
| statOne | 28080 | 17 | — | 0460-statistics-1.js |
| allSame | 28100 | 1 | — | 0460-statistics-1.js |
| statLine | 28103 | 17 | — | 0460-statistics-1.js |
| statR2 | 28122 | 10 | — | 0460-statistics-1.js |
| statModels | 28133 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28252 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28262 | 14 | — | 0460-statistics-1.js |
| slipKey | 28304 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28306 | 155 | — | 0460-statistics-1.js |
| importDecode | 28476 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28493 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28514 | 7 | — | 0460-statistics-1.js |
| importParse | 28522 | 33 | — | 0460-statistics-1.js |
| importFailText | 28555 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28566 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28581 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28656 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28680 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28686 | 2 | — | 0460-statistics-1.js |
| noteWord | 28689 | 1 | — | 0460-statistics-1.js |
| noteUses | 28691 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28700 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29351 | 9 | — | 0460-statistics-1.js |
| DISTS | 29361 | 7 | — | 0460-statistics-1.js |
| distCheck | 29370 | 7 | — | 0460-statistics-1.js |
| distPdf | 29378 | 14 | — | 0460-statistics-1.js |
| distMoments | 29410 | 7 | — | 0470-statistics-2.js |
| distRange | 29417 | 8 | — | 0470-statistics-2.js |
| distExpr | 29431 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29448 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29491 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29519 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29535 | 8 | — | 0470-statistics-2.js |
| tickNum | 29543 | 1 | — | 0470-statistics-2.js |
| binStep | 29547 | 10 | — | 0470-statistics-2.js |
| statPoly | 29558 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29579 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29581 | 1 | — | 0470-statistics-2.js |
| statsWith | 29585 | 6 | — | 0470-statistics-2.js |
| openStatsTool | 29591 | 700 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30291 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 30654 | 1 | — | 0480-tools-1.js |
| toolMatches | 30655 | 6 | — | 0480-tools-1.js |
| toolTexts | 30666 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 30679 | 1 | — | 0480-tools-1.js |
| loadIT0 | 30688 | 4 | — | 0480-tools-1.js |
| toolMoment | 30697 | 1 | — | 0480-tools-1.js |
| toolCopy | 30698 | 1 | — | 0480-tools-1.js |
| toolKeep | 30699 | 1 | — | 0480-tools-1.js |
| toolMemo | 30701 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 30702 | 1 | — | 0480-tools-1.js |
| itApi | 30703 | 8 | — | 0480-tools-1.js |
| loadCAD | 30712 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 30718 | 4 | — | 0480-tools-1.js |
| cadApi | 30722 | 12 | — | 0480-tools-1.js |
| openCAD | 30734 | 4 | — | 0480-tools-1.js |
| pickCad | 30740 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 30765 | 8 | — | 0480-tools-1.js |
| cadArrived | 30773 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 30800 | 1 | — | 0480-tools-1.js |
| loadAR0 | 30803 | 4 | — | 0480-tools-1.js |
| arApi | 30809 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 30816 | 3 | — | 0480-tools-1.js |
| loadTech | 30822 | 4 | — | 0480-tools-1.js |
| jsonOf | 30826 | 1 | — | 0480-tools-1.js |
| techApi | 30827 | 23 | — | 0480-tools-1.js |
| openTech | 30850 | 3 | — | 0480-tools-1.js |
| addToolLine | 30855 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 30868 | 1 | — | 0480-tools-1.js |
| itKindOf | 30873 | 15 | — | 0480-tools-1.js |
| itWork | 30888 | 4 | — | 0480-tools-1.js |
| itPreview | 30893 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 30902 | 6 | — | 0480-tools-1.js |
| updateItBand | 30911 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 30927 | 3 | — | 0480-tools-1.js |
| useTool | 30930 | 11 | — | 0480-tools-1.js |
| toolRow | 30941 | 5 | — | 0480-tools-1.js |
| openTools | 30946 | 34 | — | 0480-tools-1.js |
| PH_CATS | 30989 | 2 | — | 0480-tools-1.js |
| PV | 30992 | 23 | — | 0480-tools-1.js |
| PHYS | 31017 | 144 | — | 0480-tools-1.js |
| sigDigits | 31162 | 8 | — | 0480-tools-1.js |
| sigRound | 31172 | 13 | — | 0480-tools-1.js |
| unitShow | 31186 | 1 | — | 0480-tools-1.js |
| supNum | 31187 | 1 | — | 0480-tools-1.js |
| unitDim | 31190 | 8 | — | 0480-tools-1.js |
| physValue | 31200 | 11 | — | 0480-tools-1.js |
| physParse | 31212 | 6 | — | 0480-tools-1.js |
| physSolve | 31219 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31259 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 31456 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31457 | 1 | — | 0480-tools-1.js |
| prRng | 31460 | 5 | — | 0480-tools-1.js |
| prGcd | 31465 | 1 | — | 0480-tools-1.js |
| prQ | 31466 | 1 | — | 0480-tools-1.js |
| prQtext | 31467 | 1 | — | 0480-tools-1.js |
| prPoly | 31470 | 9 | — | 0480-tools-1.js |
| prMake | 31480 | 75 | — | 0480-tools-1.js |
| prSteps | 31556 | 1 | — | 0480-tools-1.js |
| prAsk | 31557 | 6 | — | 0480-tools-1.js |
| prAnswer | 31564 | 8 | — | 0480-tools-1.js |
| prParts | 31573 | 7 | — | 0480-tools-1.js |
| prJudge | 31581 | 23 | — | 0480-tools-1.js |
| prHint | 31605 | 11 | — | 0480-tools-1.js |
| prRedo | 31616 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 31617 | 1 | — | 0480-tools-1.js |
| prRedoDel | 31618 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 31622 | 2 | — | 0480-tools-1.js |
| prIsIT | 31624 | 1 | — | 0480-tools-1.js |
| prSub | 31625 | 1 | — | 0480-tools-1.js |
| prGroup4 | 31626 | 1 | — | 0480-tools-1.js |
| prMakeIT | 31627 | 76 | — | 0480-tools-1.js |
| prAskIT | 31703 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 31729 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 31741 | 18 | — | 0480-tools-1.js |
| prHintIT | 31760 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 31788 | 32 | — | 0480-tools-1.js |
| itGoName | 31936 | 6 | — | 0490-tools-2.js |
| itGo | 31942 | 4 | — | 0490-tools-2.js |
| itIndexInto | 31947 | 23 | — | 0490-tools-2.js |
| openITIndex | 31970 | 12 | — | 0490-tools-2.js |
| prPrintPage | 31984 | 13 | — | 0490-tools-2.js |
| prPrint | 31997 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32007 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32117 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32201 | 1 | — | 0490-tools-2.js |
| cardOf | 32210 | 1 | — | 0490-tools-2.js |
| levelName | 32211 | 1 | — | 0490-tools-2.js |
| openLearn | 32212 | 30 | — | 0490-tools-2.js |
| cardGraph | 32243 | 34 | — | 0490-tools-2.js |
| cardExample | 32280 | 18 | — | 0490-tools-2.js |
| cardSection | 32298 | 1 | — | 0490-tools-2.js |
| symLearned | 32315 | 1 | — | 0490-tools-2.js |
| symDictInto | 32316 | 26 | — | 0490-tools-2.js |
| symExample | 32344 | 5 | — | 0490-tools-2.js |
| symSlider | 32350 | 25 | — | 0490-tools-2.js |
| openSymCard | 32376 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32403 | 33 | — | 0490-tools-2.js |
| openCard | 32437 | 34 | — | 0490-tools-2.js |
| autoArgs | 32472 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32482 | 27 | — | 0490-tools-2.js |
| keyWhere | 32513 | 8 | — | 0490-tools-2.js |
| howShown | 32521 | 1 | — | 0490-tools-2.js |
| howGo | 32522 | 1 | — | 0490-tools-2.js |
| howRow | 32523 | 9 | — | 0490-tools-2.js |
| cardForLine | 32533 | 24 | — | 0490-tools-2.js |
| cardKeys | 32558 | 1 | — | 0490-tools-2.js |
| cardHow | 32563 | 7 | — | 0490-tools-2.js |
| lsE | 32571 | 1 | — | 0490-tools-2.js |
| lsS | 32572 | 1 | — | 0490-tools-2.js |
| lessonFill | 32583 | 10 | — | 0490-tools-2.js |
| prHow | 32594 | 1 | — | 0490-tools-2.js |
| unitSheet | 32597 | 10 | — | 0490-tools-2.js |
| newestLine | 32610 | 1 | — | 0490-tools-2.js |
| openToolId | 32611 | 1 | — | 0490-tools-2.js |
| open3dTry | 32612 | 7 | — | 0490-tools-2.js |
| needLine | 32619 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 32620 | 36 | — | 0490-tools-2.js |
| openAppCard | 32656 | 9 | — | 0490-tools-2.js |
| ownFormulas | 32675 | 4 | — | 0490-tools-2.js |
| openAreaTool | 32680 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 32688 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 32700 | 8 | — | 0500-lists.js |
| openLists | 32708 | 6 | — | 0500-lists.js |
| recalcWithDigits | 32718 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 32777 | 2 | — | 0510-result-actions.js |
| copyActs | 32779 | 1 | — | 0510-result-actions.js |
| valueSheet | 32780 | 6 | — | 0510-result-actions.js |
| resultSheet | 32788 | 12 | — | 0510-result-actions.js |
| shownToEngine | 32802 | 7 | — | 0510-result-actions.js |
| keepResult | 32814 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 32981 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33183 | 31 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33216 | 10 | — | 0520-settings.js |
| fitBar | 33230 | 8 | — | 0520-settings.js |
| setPrecisionNow | 33241 | 10 | — | 0520-settings.js |
| precisionSheet | 33252 | 14 | — | 0520-settings.js |
| cycle | 33266 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33292 | 5 | — | 0530-about.js |
| shareApp | 33298 | 6 | — | 0530-about.js |
| sendFeedback | 33306 | 9 | — | 0530-about.js |
| openAbout | 33315 | 51 | — | 0530-about.js |
| loadLicenses | 33367 | 10 | — | 0530-about.js |
| openLicenses | 33377 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 33407 | 1 | — | 0540-pro.js |
| proPrompt | 33413 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33450 | 5 | — | 0540-pro.js |
| openTerms | 33458 | 1 | — | 0540-pro.js |
| cautionLine | 33464 | 4 | — | 0540-pro.js |
| joinSentences | 33469 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33474 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33486 | 1 | — | 0540-pro.js |
| PRO_LINE | 33488 | 24 | — | 0540-pro.js |
| PRO_INFO | 33513 | 32 | — | 0540-pro.js |
| proFeatures | 33549 | 7 | — | 0540-pro.js |
| proIco | 33579 | 6 | — | 0540-pro.js |
| freeFeatures | 33586 | 6 | — | 0540-pro.js |
| openPro | 33592 | 7 | — | 0540-pro.js |
| proStrip | 33603 | 18 | — | 0540-pro.js |
| fillPro | 33621 | 78 | — | 0540-pro.js |
| buyPro | 33699 | 4 | — | 0540-pro.js |
| restorePro | 33703 | 5 | — | 0540-pro.js |
| proChanged | 33709 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 33725 | 30 | — | 0550-export.js |
| plainNumber | 33756 | 5 | — | 0550-export.js |
| clearHistImport | 33769 | 4 | histImport | 0550-export.js |
| importHistory | 33773 | 6 | histImport | 0550-export.js |
| csvContext | 33794 | 6 | — | 0550-export.js |
| readContext | 33800 | 13 | — | 0550-export.js |
| mapSnapshot | 33813 | 1 | — | 0550-export.js |
| fitFormOk | 33818 | 1 | — | 0550-export.js |
| histArith | 33819 | 16 | — | 0550-export.js |
| histValueOk | 33835 | 1 | — | 0550-export.js |
| histDec | 33843 | 1 | — | 0550-export.js |
| histKindCell | 33849 | 1 | — | 0550-export.js |
| histSolFits | 33855 | 7 | — | 0550-export.js |
| histValueFits | 33865 | 14 | — | 0550-export.js |
| histToolFromFile | 33883 | 15 | — | 0550-export.js |
| histKeyExpr | 33899 | 1 | — | 0550-export.js |
| histFromComma | 33901 | 7 | — | 0550-export.js |
| histFromFile | 33912 | 6 | — | 0550-export.js |
| histExprFromFile | 33921 | 4 | — | 0550-export.js |
| histMinute | 33927 | 1 | — | 0550-export.js |
| histFileSame | 33940 | 24 | — | 0550-export.js |
| histAnswerKey | 33967 | 6 | — | 0550-export.js |
| histSameLine | 33973 | 7 | — | 0550-export.js |
| renumberRead | 33984 | 13 | histNo | 0550-export.js |
| histTimeFromFile | 33998 | 6 | — | 0550-export.js |
| parseHistoryFile | 34005 | 69 | — | 0550-export.js |
| histCsvKey | 34081 | 1 | — | 0550-export.js |
| readHistoryFile | 34090 | 69 | histPinned | 0550-export.js |
| historyFileText | 34163 | 1 | — | 0550-export.js |
| exportHistory | 34166 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34197 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34202 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34210 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34220 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34226 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34235 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34253 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34283 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34306 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34313 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 34348 | 7 | — | 0570-back-pause.js |
| resetKeys | 34359 | 20 | — | 0570-back-pause.js |
| resetSheet | 34379 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 34404 | 12 | — | 0570-back-pause.js |
| undoReady | 34418 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 34422 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 34424 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 34427 | 7 | — | 0570-back-pause.js |
| resetAll | 34434 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 34464 | 5 | — | 0570-back-pause.js |
| putBackDefs | 34470 | 10 | — | 0570-back-pause.js |
| resetUndo | 34480 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 34540 | 7 | — | 0570-back-pause.js |
| backupPartOf | 34549 | 9 | — | 0570-back-pause.js |
| plainObj | 34558 | 1 | — | 0570-back-pause.js |
| nameOk | 34560 | 1 | — | 0570-back-pause.js |
| textOk | 34561 | 1 | — | 0570-back-pause.js |
| defVarOk | 34562 | 1 | — | 0570-back-pause.js |
| defFuncOk | 34563 | 1 | — | 0570-back-pause.js |
| symIdsOk | 34566 | 2 | — | 0570-back-pause.js |
| backupValue | 34569 | 51 | — | 0570-back-pause.js |
| backupCheck | 34623 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 34672 | 4 | — | 0570-back-pause.js |
| utf8Size | 34697 | 10 | — | 0570-back-pause.js |
| megabytes | 34707 | 1 | — | 0570-back-pause.js |
| groupedInt | 34708 | 1 | — | 0570-back-pause.js |
| backupOver | 34710 | 35 | — | 0570-back-pause.js |
| backupData | 34746 | 23 | — | 0570-back-pause.js |
| backupExport | 34769 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 34806 | 12 | — | 0570-back-pause.js |
| backupImportPick | 34820 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 34838 | 13 | — | 0570-back-pause.js |
| backupArrived | 34852 | 7 | — | 0570-back-pause.js |
| backupSheet | 34860 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 34890 | 12 | — | 0570-back-pause.js |
| backupApply | 34902 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 34950 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 34951 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 34984 | 3 | — | 0580-boot.js |
| activeSkin | 34987 | 1 | — | 0580-boot.js |
| skinFace | 34989 | 6 | — | 0580-boot.js |
| openSettingAt | 34996 | 8 | — | 0580-boot.js |
| openThemes | 35005 | 5 | — | 0580-boot.js |
| closeSkinTip | 35015 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35016 | 21 | skinTip | 0580-boot.js |
| tellBars | 35040 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35050 | 7 | — | 0580-boot.js |
| addKeyHint | 35058 | 4 | — | 0580-boot.js |
| syncKeyHints | 35062 | 6 | — | 0580-boot.js |
| fitKeyHints | 35070 | 13 | — | 0580-boot.js |
| applyTheme | 35084 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35115 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35139 | 20 | — | 0580-boot.js |
| chooseLanguage | 35162 | 5 | — | 0580-boot.js |
| langAutoLabel | 35168 | 5 | — | 0580-boot.js |
| langAutoNote | 35173 | 1 | — | 0580-boot.js |
| setLanguage | 35174 | 25 | — | 0580-boot.js |
| boot | 35223 | 28 | — | 0580-boot.js |
| startupMark | 35256 | 8 | — | 0580-boot.js |
| startEngine | 35264 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
