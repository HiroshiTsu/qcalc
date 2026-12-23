# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,761、ページの関数の一番上の関数 1,603、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22937 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30745 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29774 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24323 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5250 | 253 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22681 | 251 | 3D plot | 0310-3d-plot-3.js |
| simpleTool | 27632 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25751 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34254 | 205 | settings | 0520-settings.js |
| openPlot | 13569 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16487 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24968 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21767 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32503 | 193 | tools | 0480-tools-1.js |
| openWhole | 8985 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19081 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31483 | 179 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20760 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19847 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16710 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21559 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29374 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11317 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 26060 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32257 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17275 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16232 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15986 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14271 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21233 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11479 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1687 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2678 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27866 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1561 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10740 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1694 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2184 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2419 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26233 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8119 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2643 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26361 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29647 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1691 | 46 | 2 | keepLine, releaseKept |
| histSel | 1669 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1696 | 7 | 2 | liveCell, liveCellOff |
| page | 1978 | 7 | 2 | setPage, settingsChanged |
| sugData | 12393 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36389 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1669 | 4 | 2 | closeNews, showNews |
| memory | 1671 | 4 | 2 | memAdd, memOp |
| fromBand | 1697 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 539 | 3 | 2 | ansAgain, ansBack |
| committing | 5227 | 3 | 2 | commit, commitWork |
| stopping | 5227 | 3 | 2 | commit, commitWork |
| skinTip | 36454 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1669 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1696 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1767 | 2 | 2 | autoFold, foldKeys |
| refitT | 755 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 836 | 1 | 2 | openSettings, saveSettings |
| livePending | 1695 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5227 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11852 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12393 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35075 | 1 | 2 | clearHistImport, importHistory |
| S | 804 | 80 | 1 | openSettings |
| NF | 875 | 45 | 1 | applyNumFmt |
| commaMode | 875 | 35 | 1 | applyNumFmt |
| engineReady | 3243 | 11 | 1 | startEngine |
| ansNos | 1578 | 8 | 1 | setAnsNos |
| PRO | 1128 | 6 | 1 | proChanged |
| keysFolded | 2228 | 6 | 1 | foldKeys |
| dualKeys | 2184 | 5 | 1 | applyDualKeys |
| histTouching | 1710 | 4 | 1 | histTouchEnd |
| rpnKeys | 2137 | 4 | 1 | buildKeypad |
| digitsSeen | 27076 | 4 | 1 | digitsMark |
| histReveal | 1700 | 3 | 1 | revealHistLine |
| pinch | 1827 | 3 | 1 | bindPinch |
| engineName | 34588 | 3 | 1 | startEngine |
| toastTimer | 347 | 2 | 1 | toast |
| ansFromPage | 549 | 2 | 1 | setAnsFromPage |
| liveRes | 1695 | 2 | 1 | showPreview |
| progEl | 2356 | 2 | 1 | progBand |
| previewTimer | 3243 | 2 | 1 | exprChanged |
| busyTimer | 5227 | 2 | 1 | commitWork |
| flashTimer | 5524 | 2 | 1 | flashRecorded |
| heldTimer | 362 | 1 | 1 | heldNote |
| fitScales | 755 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 332 | 1 | — | 0020-helpers.js |
| trf | 335 | 1 | — | 0020-helpers.js |
| debounce | 340 | 1 | — | 0020-helpers.js |
| vibrate | 341 | 1 | — | 0020-helpers.js |
| own | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 363 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 368 | 4 | — | 0020-helpers.js |
| copyText | 374 | 4 | — | 0020-helpers.js |
| openUrl | 378 | 4 | — | 0020-helpers.js |
| manualLang | 392 | 1 | — | 0020-helpers.js |
| manualUrl | 393 | 1 | — | 0020-helpers.js |
| manualPdf | 394 | 1 | — | 0020-helpers.js |
| loadManual | 395 | 11 | — | 0020-helpers.js |
| openManualWeb | 407 | 4 | — | 0020-helpers.js |
| openManual | 412 | 13 | — | 0020-helpers.js |
| renderManual | 425 | 32 | — | 0020-helpers.js |
| manualGo | 457 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 555 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 733 | 1 | — | 0040-settings.js |
| clampText | 734 | 1 | — | 0040-settings.js |
| textFactor | 735 | 1 | — | 0040-settings.js |
| textScale | 736 | 1 | — | 0040-settings.js |
| histScale | 737 | 1 | — | 0040-settings.js |
| wrapMode | 745 | 1 | — | 0040-settings.js |
| wrapChars | 746 | 1 | — | 0040-settings.js |
| applyWrap | 747 | 5 | — | 0040-settings.js |
| applyTextSize | 756 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 772 | 5 | refitT | 0040-settings.js |
| setTextFactor | 779 | 8 | — | 0040-settings.js |
| saveSettings | 837 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 857 | 4 | — | 0050-number-format.js |
| localeFormat | 864 | 11 | — | 0050-number-format.js |
| groupLike | 882 | 14 | — | 0050-number-format.js |
| applyNumFmt | 897 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 929 | 14 | — | 0050-number-format.js |
| isDigit | 943 | 1 | — | 0050-number-format.js |
| ungroupDots | 949 | 5 | — | 0050-number-format.js |
| toInternal | 954 | 10 | — | 0050-number-format.js |
| basedPoint | 965 | 1 | — | 0050-number-format.js |
| toDisplay | 967 | 8 | — | 0050-number-format.js |
| mathSource | 992 | 13 | — | 0050-number-format.js |
| commaMath | 1006 | 17 | — | 0050-number-format.js |
| decSign | 1024 | 1 | — | 0050-number-format.js |
| digitSpaces | 1036 | 22 | — | 0050-number-format.js |
| groupedRun | 1061 | 11 | — | 0050-number-format.js |
| inverseProblem | 1075 | 7 | — | 0050-number-format.js |
| formatProblem | 1083 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1129 | 8 | — | 0060-pro.js |
| proOffered | 1137 | 1 | — | 0060-pro.js |
| hasPro | 1138 | 1 | — | 0060-pro.js |
| proGate | 1209 | 6 | — | 0060-pro.js |
| maxPrecision | 1215 | 1 | — | 0060-pro.js |
| try3dLeft | 1225 | 4 | — | 0060-pro.js |
| can3d | 1229 | 1 | — | 0060-pro.js |
| may3d | 1231 | 1 | — | 0060-pro.js |
| open3dOk | 1233 | 6 | — | 0060-pro.js |
| startTry3d | 1239 | 6 | — | 0060-pro.js |
| endTry3d | 1246 | 7 | — | 0060-pro.js |
| showTry3d | 1253 | 1 | — | 0060-pro.js |
| trycadLeft | 1258 | 1 | — | 0060-pro.js |
| trycadMark | 1262 | 1 | — | 0060-pro.js |
| trycadWasOn | 1263 | 1 | — | 0060-pro.js |
| cadOk | 1264 | 12 | — | 0060-pro.js |
| endTrycad | 1276 | 6 | — | 0060-pro.js |
| left3d | 1284 | 6 | — | 0060-pro.js |
| reviewApi | 1314 | 4 | — | 0060-pro.js |
| reviewRec | 1318 | 1 | — | 0060-pro.js |
| installTime | 1326 | 6 | — | 0060-pro.js |
| reviewWhy | 1333 | 22 | — | 0060-pro.js |
| reviewMoment | 1356 | 6 | — | 0060-pro.js |
| askReview | 1362 | 6 | — | 0060-pro.js |
| reviewNote | 1368 | 1 | — | 0060-pro.js |
| noteUse | 1374 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1379 | 9 | — | 0060-pro.js |
| reviewDone | 1389 | 7 | — | 0060-pro.js |
| decimalsOnly | 1403 | 1 | — | 0060-pro.js |
| optsFor | 1404 | 4 | — | 0060-pro.js |
| addNotes | 1411 | 4 | — | 0060-pro.js |
| exactBeside | 1418 | 4 | — | 0060-pro.js |
| plainerForms | 1422 | 16 | — | 0060-pro.js |
| engineOpts | 1438 | 7 | — | 0060-pro.js |
| timeLimit | 1468 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1486 | 14 | — | 0070-history.js |
| histLineCheck | 1526 | 16 | — | 0070-history.js |
| validAnsNo | 1542 | 1 | — | 0070-history.js |
| histNoOf | 1560 | 1 | — | 0070-history.js |
| numberLines | 1563 | 6 | histNo | 0070-history.js |
| ansSkip | 1577 | 1 | — | 0070-history.js |
| setAnsNos | 1586 | 4 | ansNos | 0070-history.js |
| ansOf | 1592 | 13 | — | 0070-history.js |
| ansFollowHistory | 1607 | 12 | — | 0070-history.js |
| ansNowIndex | 1620 | 6 | — | 0070-history.js |
| toAsk | 1641 | 1 | — | 0070-history.js |
| askUses | 1642 | 16 | — | 0070-history.js |
| saveHistoryNow | 1659 | 1 | — | 0070-history.js |
| trimHistory | 1662 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1721 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1727 | 1 | — | 0080-elements-1.js |
| histUser | 1728 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1729 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1755 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1770 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1781 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1803 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1809 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1828 | 1 | — | 0080-elements-1.js |
| pinchApply | 1831 | 9 | — | 0080-elements-1.js |
| freezeLong | 1844 | 9 | — | 0080-elements-1.js |
| thawLong | 1853 | 1 | — | 0080-elements-1.js |
| bindPinch | 1854 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1964 | 1 | — | 0080-elements-1.js |
| makeKey | 2003 | 44 | — | 0080-elements-1.js |
| bindPress | 2050 | 26 | — | 0080-elements-1.js |
| openVarPop | 2079 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2093 | 1 | — | 0080-elements-1.js |
| symPage | 2097 | 23 | — | 0080-elements-1.js |
| symFields | 2121 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2138 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2186 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2209 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2210 | 12 | — | 0080-elements-1.js |
| foldKeys | 2229 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2245 | 35 | — | 0080-elements-1.js |
| setPage | 2280 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2293 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2306 | 9 | — | 0080-elements-1.js |
| progOn | 2326 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2327 | 4 | — | 0080-elements-1.js |
| progType | 2332 | 7 | — | 0080-elements-1.js |
| progInt | 2340 | 5 | — | 0080-elements-1.js |
| progParts | 2345 | 11 | — | 0080-elements-1.js |
| progBand | 2357 | 10 | progEl | 0080-elements-1.js |
| progSave | 2367 | 1 | — | 0080-elements-1.js |
| rpnClean | 2383 | 9 | — | 0080-elements-1.js |
| rpnItem | 2393 | 8 | — | 0080-elements-1.js |
| rpnLine | 2402 | 1 | — | 0080-elements-1.js |
| rpnFill | 2404 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2411 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2418 | 1 | — | 0080-elements-1.js |
| rpnSave | 2420 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2421 | 1 | — | 0080-elements-1.js |
| rpnKey | 2425 | 7 | — | 0080-elements-1.js |
| rpnArg | 2435 | 14 | — | 0080-elements-1.js |
| rpnWork | 2452 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2462 | 1 | — | 0080-elements-1.js |
| rpnTake | 2463 | 15 | — | 0080-elements-1.js |
| rpnOp | 2478 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2503 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2514 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2525 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2531 | 7 | — | 0080-elements-1.js |
| rpnShown | 2542 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2555 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2586 | 6 | — | 0080-elements-1.js |
| progRefresh | 2593 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2598 | 37 | — | 0080-elements-1.js |
| offerUndo | 2644 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2649 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2667 | 8 | — | 0080-elements-1.js |
| tgt | 2679 | 1 | — | 0080-elements-1.js |
| targetChanged | 2680 | 1 | — | 0080-elements-1.js |
| boxSelected | 2682 | 1 | — | 0080-elements-1.js |
| insert | 2683 | 32 | — | 0080-elements-1.js |
| naturalKey | 2720 | 17 | — | 0080-elements-1.js |
| naturalMove | 2739 | 11 | — | 0080-elements-1.js |
| mlOn | 2757 | 1 | — | 0080-elements-1.js |
| mlSetup | 2768 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2797 | 1 | — | 0080-elements-1.js |
| mlFromField | 2800 | 12 | — | 0080-elements-1.js |
| mlChanged | 2813 | 12 | — | 0080-elements-1.js |
| mlWords | 2826 | 5 | — | 0080-elements-1.js |
| mlTeX | 2836 | 15 | — | 0080-elements-1.js |
| mlInsert | 2852 | 11 | — | 0080-elements-1.js |
| mlAction | 2864 | 9 | — | 0080-elements-1.js |
| action | 2873 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2963 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3081 | 14 | — | 0080-elements-1.js |
| autosize | 3095 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3117 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3124 | 15 | — | 0080-elements-1.js |
| revealX | 3139 | 15 | — | 0080-elements-1.js |
| focusExpr | 3154 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3172 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3205 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3221 | 12 | — | 0090-elements-2.js |
| normalizeField | 3233 | 7 | — | 0090-elements-2.js |
| noteField | 3250 | 9 | — | 0090-elements-2.js |
| stepField | 3259 | 13 | — | 0090-elements-2.js |
| syncTyping | 3274 | 1 | — | 0090-elements-2.js |
| exprChanged | 3275 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3296 | 1 | — | 0090-elements-2.js |
| asRead | 3297 | 1 | — | 0090-elements-2.js |
| treeProblem | 3299 | 15 | — | 0090-elements-2.js |
| isOpen | 3315 | 1 | — | 0090-elements-2.js |
| updateMathView | 3319 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3349 | 8 | — | 0090-elements-2.js |
| mathMarks | 3360 | 9 | — | 0090-elements-2.js |
| naturalSource | 3372 | 8 | — | 0090-elements-2.js |
| revealAt | 3380 | 10 | — | 0090-elements-2.js |
| revealIn | 3391 | 5 | — | 0090-elements-2.js |
| inputNotes | 3431 | 82 | — | 0090-elements-2.js |
| withNotes | 3515 | 10 | — | 0090-elements-2.js |
| previewFor | 3527 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3554 | 9 | — | 0090-elements-2.js |
| previewRefs | 3566 | 9 | — | 0090-elements-2.js |
| runPreview | 3575 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3612 | 16 | — | 0090-elements-2.js |
| shownText | 3629 | 6 | — | 0090-elements-2.js |
| displayResult | 3635 | 6 | — | 0090-elements-2.js |
| copyResultText | 3643 | 5 | — | 0090-elements-2.js |
| latexOf | 3651 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3685 | 20 | — | 0090-elements-2.js |
| ungroupText | 3707 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3713 | 4 | — | 0090-elements-2.js |
| resultText | 3717 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3728 | 40 | — | 0090-elements-2.js |
| supText | 3781 | 1 | — | 0090-elements-2.js |
| topApprox | 3783 | 13 | — | 0090-elements-2.js |
| resultLines | 3797 | 7 | — | 0090-elements-2.js |
| hasUnits | 3805 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3811 | 7 | — | 0090-elements-2.js |
| numberNodes | 3821 | 41 | — | 0090-elements-2.js |
| plainInto | 3863 | 14 | — | 0090-elements-2.js |
| groupText | 3883 | 14 | — | 0090-elements-2.js |
| mathWords | 3901 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3965 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3996 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4033 | 7 | — | 0090-elements-2.js |
| showResult | 4040 | 20 | — | 0090-elements-2.js |
| showReply | 4060 | 1 | — | 0090-elements-2.js |
| fitLines | 4063 | 27 | — | 0090-elements-2.js |
| isMathWord | 4093 | 1 | — | 0090-elements-2.js |
| mathResult | 4096 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4237 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4238 | 6 | — | 0090-elements-2.js |
| endsOpen | 4245 | 1 | — | 0090-elements-2.js |
| localMessage | 4246 | 13 | — | 0090-elements-2.js |
| sayable | 4267 | 1 | — | 0090-elements-2.js |
| POLE | 4268 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4269 | 1 | — | 0090-elements-2.js |
| typedCall | 4271 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4282 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4294 | 1 | — | 0100-giac-1.js |
| casKind | 4295 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4314 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4326 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4336 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4346 | 10 | — | 0100-giac-1.js |
| casHint | 4357 | 13 | — | 0100-giac-1.js |
| casLoad | 4373 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4377 | 9 | — | 0100-giac-1.js |
| casFailText | 4388 | 1 | — | 0100-giac-1.js |
| casPlain | 4395 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4396 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4401 | 6 | — | 0100-giac-1.js |
| casSame | 4409 | 5 | — | 0100-giac-1.js |
| casNum | 4430 | 6 | — | 0100-giac-1.js |
| casClose | 4438 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4443 | 1 | — | 0100-giac-1.js |
| listOf | 4444 | 1 | — | 0100-giac-1.js |
| casCheck | 4445 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4553 | 5 | — | 0100-giac-1.js |
| casDefinite | 4563 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4615 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4647 | 23 | — | 0100-giac-1.js |
| topSplit | 4671 | 9 | — | 0100-giac-1.js |
| casAngled | 4686 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4692 | 12 | — | 0100-giac-1.js |
| casSigned | 4707 | 9 | — | 0100-giac-1.js |
| casTry | 4716 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4851 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4872 | 58 | — | 0100-giac-1.js |
| topArgs | 4931 | 10 | — | 0100-giac-1.js |
| orderNote | 4945 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4948 | 1 | — | 0100-giac-1.js |
| engineForm | 4949 | 1 | — | 0100-giac-1.js |
| engineFormOld | 4950 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4951 | 44 | — | 0100-giac-1.js |
| exactAgain | 5006 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5017 | 31 | — | 0100-giac-1.js |
| QUANTITY | 5054 | 15 | — | 0100-giac-1.js |
| quantityName | 5069 | 1 | — | 0100-giac-1.js |
| dimText | 5071 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5083 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5088 | 25 | — | 0100-giac-1.js |
| showPreview | 5121 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5133 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5134 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5135 | 36 | — | 0100-giac-1.js |
| inchHint | 5174 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5185 | 1 | — | 0100-giac-1.js |
| symbolNote | 5188 | 20 | — | 0100-giac-1.js |
| inchNote | 5208 | 11 | — | 0100-giac-1.js |
| cutMessage | 5220 | 6 | — | 0100-giac-1.js |
| commit | 5238 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5250 | 253 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5518 | 1 | — | 0100-giac-1.js |
| keptStale | 5519 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5521 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5525 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5532 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5576 | 19 | — | 0100-giac-1.js |
| releaseKept | 5597 | 31 | kept | 0100-giac-1.js |
| keptCut | 5634 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5682 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5706 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5716 | 16 | — | 0100-giac-1.js |
| definitionMade | 5732 | 30 | — | 0100-giac-1.js |
| setInput | 5762 | 8 | — | 0100-giac-1.js |
| hasAns | 5776 | 1 | — | 0110-giac-2.js |
| ansResolved | 5777 | 13 | — | 0110-giac-2.js |
| ansAgain | 5795 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5819 | 7 | — | 0110-giac-2.js |
| announce | 5851 | 7 | — | 0110-giac-2.js |
| formBoxes | 5884 | 1 | — | 0110-giac-2.js |
| cfRow | 5886 | 1 | — | 0110-giac-2.js |
| cfCol | 5887 | 1 | — | 0110-giac-2.js |
| cfOp | 5888 | 1 | — | 0110-giac-2.js |
| cfBig | 5889 | 1 | — | 0110-giac-2.js |
| cfT | 5890 | 1 | — | 0110-giac-2.js |
| cfLbl | 5891 | 1 | — | 0110-giac-2.js |
| textWidth | 5991 | 1 | — | 0110-giac-2.js |
| cfTeX | 5993 | 1 | — | 0110-giac-2.js |
| renderTeX | 5994 | 4 | — | 0110-giac-2.js |
| scanBox | 6002 | 11 | — | 0110-giac-2.js |
| boxText | 6014 | 5 | — | 0110-giac-2.js |
| isName | 6019 | 1 | — | 0110-giac-2.js |
| asUnknown | 6022 | 5 | — | 0110-giac-2.js |
| formUnknown | 6030 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6032 | 9 | — | 0110-giac-2.js |
| formVar | 6042 | 5 | — | 0110-giac-2.js |
| formValue | 6047 | 10 | — | 0110-giac-2.js |
| eqNames | 6058 | 4 | — | 0110-giac-2.js |
| countEq | 6062 | 1 | — | 0110-giac-2.js |
| formProblems | 6064 | 36 | — | 0110-giac-2.js |
| formMissing | 6101 | 9 | — | 0110-giac-2.js |
| openForm | 6111 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6234 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6296 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6320 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6370 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6374 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6409 | 7 | — | 0110-giac-2.js |
| showCellPos | 6416 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6421 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6449 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6459 | 1 | — | 0110-giac-2.js |
| buildEquations | 6460 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6494 | 2 | — | 0110-giac-2.js |
| removeEquation | 6496 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6507 | 6 | — | 0110-giac-2.js |
| eqSide | 6514 | 5 | — | 0110-giac-2.js |
| solveExpr | 6519 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6533 | 4 | — | 0110-giac-2.js |
| closeForm | 6537 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6549 | 4 | — | 0110-giac-2.js |
| focusBox | 6556 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6565 | 11 | — | 0110-giac-2.js |
| formEnter | 6579 | 17 | — | 0110-giac-2.js |
| formChanged | 6596 | 67 | — | 0110-giac-2.js |
| revealResult | 6667 | 14 | — | 0110-giac-2.js |
| formInsert | 6682 | 17 | — | 0110-giac-2.js |
| formCalculate | 6699 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6732 | 8 | — | 0110-giac-2.js |
| formRestore | 6740 | 8 | — | 0110-giac-2.js |
| formRemember | 6749 | 19 | — | 0110-giac-2.js |
| keepDraft | 6771 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6776 | 5 | — | 0110-giac-2.js |
| formStep | 6782 | 14 | — | 0110-giac-2.js |
| formClear | 6796 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6807 | 23 | — | 0110-giac-2.js |
| matrixCells | 6831 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6841 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6854 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6871 | 11 | — | 0110-giac-2.js |
| pasteValue | 6884 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6892 | 10 | — | 0110-giac-2.js |
| pastedValues | 6903 | 12 | — | 0110-giac-2.js |
| pasteText | 6917 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6923 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6990 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6999 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7028 | 27 | — | 0110-giac-2.js |
| parseBlock | 7055 | 17 | — | 0110-giac-2.js |
| formPaste | 7072 | 42 | — | 0110-giac-2.js |
| splitTop | 7116 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7127 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7170 | 8 | — | 0110-giac-2.js |
| hasX | 7184 | 1 | — | 0110-giac-2.js |
| r6 | 7185 | 1 | — | 0110-giac-2.js |
| eqVars | 7186 | 4 | — | 0110-giac-2.js |
| formGraphable | 7190 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7210 | 11 | — | 0110-giac-2.js |
| around | 7221 | 1 | — | 0110-giac-2.js |
| pairText | 7222 | 1 | — | 0110-giac-2.js |
| formGraph | 7223 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7307 | 11 | — | 0120-giac-3.js |
| plotSystem | 7319 | 15 | — | 0120-giac-3.js |
| matrixRows | 7345 | 15 | — | 0120-giac-3.js |
| graphRoute | 7360 | 32 | — | 0120-giac-3.js |
| graphOf | 7392 | 23 | — | 0120-giac-3.js |
| graphLabel | 7416 | 2 | — | 0120-giac-3.js |
| plottable | 7423 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7432 | 1 | — | 0120-giac-3.js |
| beforeClose | 7434 | 4 | — | 0120-giac-3.js |
| selectBox | 7440 | 17 | — | 0120-giac-3.js |
| firstPart | 7459 | 5 | — | 0120-giac-3.js |
| referenceParts | 7477 | 1 | — | 0120-giac-3.js |
| referenceText | 7478 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7479 | 1 | — | 0120-giac-3.js |
| lineRefs | 7481 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7482 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7504 | 16 | — | 0120-giac-3.js |
| rowValue | 7550 | 7 | — | 0120-giac-3.js |
| insertText | 7560 | 7 | — | 0120-giac-3.js |
| wrapValue | 7567 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7581 | 7 | — | 0120-giac-3.js |
| roundHowText | 7589 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7595 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7620 | 4 | — | 0120-giac-3.js |
| halfUlp | 7625 | 6 | — | 0120-giac-3.js |
| keptValue | 7638 | 7 | — | 0120-giac-3.js |
| applyUnc | 7647 | 10 | — | 0120-giac-3.js |
| settlePM | 7661 | 1 | — | 0120-giac-3.js |
| settleUnc | 7666 | 21 | — | 0120-giac-3.js |
| pmRight | 7705 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7706 | 1 | — | 0120-giac-3.js |
| lossKind | 7707 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7722 | 1 | — | 0120-giac-3.js |
| lossFound | 7725 | 17 | — | 0120-giac-3.js |
| settleLoss | 7744 | 31 | — | 0120-giac-3.js |
| lossPreview | 7777 | 6 | — | 0120-giac-3.js |
| decParts | 7785 | 6 | — | 0120-giac-3.js |
| sigDigits | 7792 | 1 | — | 0120-giac-3.js |
| roundSig | 7794 | 12 | — | 0120-giac-3.js |
| decAgree | 7807 | 7 | — | 0120-giac-3.js |
| curPrecision | 7815 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7819 | 1 | — | 0120-giac-3.js |
| ansBack | 7835 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7853 | 1 | — | 0120-giac-3.js |
| bigGet | 7859 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7862 | 1 | — | 0120-giac-3.js |
| bigTried | 7863 | 1 | — | 0120-giac-3.js |
| hpGet | 7864 | 1 | — | 0120-giac-3.js |
| selUnc | 7868 | 5 | — | 0120-giac-3.js |
| lineUsable | 7874 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7876 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7880 | 5 | — | 0120-giac-3.js |
| refApprox | 7886 | 12 | — | 0120-giac-3.js |
| refineRefs | 7902 | 31 | — | 0120-giac-3.js |
| askExact | 7939 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7946 | 10 | — | 0120-giac-3.js |
| knowSure | 7958 | 17 | — | 0120-giac-3.js |
| sureRefs | 7976 | 1 | — | 0120-giac-3.js |
| lineAgain | 7982 | 1 | — | 0120-giac-3.js |
| bigExact | 7983 | 29 | — | 0120-giac-3.js |
| endsWithValue | 8025 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8037 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8043 | 4 | — | 0120-giac-3.js |
| insertResult | 8048 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8086 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8095 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8097 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8103 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8104 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8112 | 1 | — | 0120-giac-3.js |
| renderHistory | 8120 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8159 | 4 | — | 0120-giac-3.js |
| drawOlder | 8163 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8178 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8182 | 12 | — | 0120-giac-3.js |
| historyItem | 8195 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8258 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8284 | 16 | — | 0120-giac-3.js |
| oneItems | 8306 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8307 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8308 | 11 | — | 0120-giac-3.js |
| oneLines | 8319 | 14 | — | 0120-giac-3.js |
| edgeFade | 8335 | 6 | — | 0120-giac-3.js |
| fadeSel | 8345 | 1 | — | 0120-giac-3.js |
| fadesIn | 8346 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8359 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8368 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8394 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8445 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8446 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8454 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8488 | 92 | — | 0120-giac-3.js |
| functionOfX | 8583 | 8 | — | 0120-giac-3.js |
| outerParens | 8592 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8611 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8670 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8680 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8690 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8703 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8707 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8719 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8732 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8735 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8755 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8761 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8762 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8769 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8798 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8799 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8803 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8823 | 106 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8938 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8985 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9174 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9239 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9271 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9292 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10404 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10416 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10439 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10442 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10448 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10449 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10466 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10470 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10471 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10483 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10494 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10556 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10595 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10724 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10766 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10773 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10774 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10787 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10788 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10789 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10795 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10821 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10829 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10895 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10937 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10946 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10955 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10964 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10974 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10988 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11004 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11009 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11021 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11022 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11024 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11027 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11034 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 11046 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11047 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11049 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 11058 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 11073 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11084 | 1 | — | 0150-a-line-of-the.js |
| withAns | 11085 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 11102 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11118 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11133 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11147 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11148 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11150 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11197 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11215 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11223 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11244 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11245 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11256 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11269 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11303 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11317 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11471 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11480 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11498 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11507 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11528 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11534 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11555 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11561 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11571 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11586 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11618 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11623 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11662 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11691 | 17 | — | 0150-a-line-of-the.js |
| panel | 11710 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11755 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11824 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11832 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11853 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11858 | 14 | — | 0160-examples.js |
| runStarter | 11872 | 6 | nextOpts | 0160-examples.js |
| useExample | 12022 | 5 | — | 0160-examples.js |
| openExamples | 12027 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12061 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12096 | 7 | — | 0170-catalogs.js |
| catName | 12140 | 1 | — | 0170-catalogs.js |
| openCatalog | 12259 | 73 | — | 0170-catalogs.js |
| catalogRow | 12332 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12366 | 11 | — | 0170-catalogs.js |
| useItem | 12377 | 5 | — | 0170-catalogs.js |
| unitText | 12419 | 5 | — | 0170-catalogs.js |
| loadSugData | 12424 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12431 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12459 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12475 | 15 | — | 0170-catalogs.js |
| unitsIn | 12492 | 14 | — | 0170-catalogs.js |
| unitNote | 12506 | 1 | — | 0170-catalogs.js |
| conversionChips | 12541 | 13 | — | 0170-catalogs.js |
| nameChips | 12556 | 40 | — | 0170-catalogs.js |
| unitCategory | 12597 | 4 | — | 0170-catalogs.js |
| showSuggest | 12601 | 11 | — | 0170-catalogs.js |
| applySuggest | 12613 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12634 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12676 | 62 | — | 0170-catalogs.js |
| argContext | 12743 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12761 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12797 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12825 | 1 | — | 0180-plot.js |
| topParts | 12827 | 12 | — | 0180-plot.js |
| topEquals | 12840 | 9 | — | 0180-plot.js |
| lineItems | 12852 | 28 | — | 0180-plot.js |
| equal2dKey | 12884 | 1 | — | 0180-plot.js |
| equal2dFor | 12885 | 9 | — | 0180-plot.js |
| plotItems | 12894 | 7 | — | 0180-plot.js |
| itemDefines | 12904 | 1 | — | 0180-plot.js |
| boxKind | 12918 | 1 | — | 0180-plot.js |
| tRange | 12920 | 1 | — | 0180-plot.js |
| sampleCurve | 12922 | 27 | — | 0180-plot.js |
| marchCells | 12951 | 48 | — | 0180-plot.js |
| gridAxis | 12999 | 1 | — | 0180-plot.js |
| computeImplicit | 13001 | 50 | — | 0180-plot.js |
| implicitWindow | 13052 | 8 | — | 0180-plot.js |
| shownExpr | 13063 | 1 | — | 0180-plot.js |
| setItems | 13064 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13105 | 1 | — | 0190-sliders.js |
| sliderLetters | 13107 | 13 | — | 0190-sliders.js |
| withSliders | 13121 | 4 | — | 0190-sliders.js |
| sliderOf | 13128 | 9 | — | 0190-sliders.js |
| sliderSet | 13137 | 5 | — | 0190-sliders.js |
| sliderValues | 13142 | 5 | — | 0190-sliders.js |
| sliderShown | 13147 | 1 | — | 0190-sliders.js |
| sliderBox | 13150 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13276 | 22 | — | 0190-sliders.js |
| sliderGif | 13300 | 39 | — | 0190-sliders.js |
| frameWithBand | 13340 | 12 | — | 0190-sliders.js |
| closedCurve | 13354 | 6 | — | 0190-sliders.js |
| selfCrossings | 13366 | 35 | — | 0190-sliders.js |
| crossesItself | 13401 | 38 | — | 0190-sliders.js |
| overlapShare | 13442 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13478 | 1 | — | 0190-sliders.js |
| curveValue | 13479 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13495 | 23 | — | 0190-sliders.js |
| computeCurves | 13518 | 12 | — | 0190-sliders.js |
| curvesBox | 13531 | 8 | — | 0190-sliders.js |
| drawCurves | 13539 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13559 | 10 | — | 0190-sliders.js |
| openPlot | 13569 | 204 | — | 0190-sliders.js |
| openPlotWith | 13781 | 30 | — | 0190-sliders.js |
| askEngine | 13817 | 4 | — | 0190-sliders.js |
| numValue | 13825 | 5 | — | 0190-sliders.js |
| exactText | 13831 | 4 | — | 0190-sliders.js |
| withoutC | 13838 | 8 | — | 0190-sliders.js |
| applyPending | 13847 | 45 | — | 0190-sliders.js |
| compute | 13892 | 98 | — | 0190-sliders.js |
| autoView | 13990 | 50 | — | 0190-sliders.js |
| ctlRoom | 14041 | 4 | — | 0190-sliders.js |
| withoutRoom | 14046 | 5 | — | 0190-sliders.js |
| gifRoom | 14052 | 5 | — | 0190-sliders.js |
| niceStep | 14057 | 6 | — | 0190-sliders.js |
| engineNum | 14064 | 3 | — | 0190-sliders.js |
| fmt | 14068 | 7 | — | 0190-sliders.js |
| gridValues | 14077 | 8 | — | 0190-sliders.js |
| viewOk | 14086 | 4 | — | 0190-sliders.js |
| draw | 14090 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14201 | 27 | — | 0190-sliders.js |
| shortValue | 14230 | 10 | — | 0190-sliders.js |
| zoom | 14240 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14271 | 134 | — | 0190-sliders.js |
| showPoint | 14405 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14431 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14479 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14480 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14485 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14501 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14505 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14506 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14521 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14550 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14560 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14581 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14633 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14637 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14638 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14640 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14644 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14655 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14666 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14677 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14702 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14717 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14738 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14745 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14752 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14771 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14789 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14791 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14804 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14831 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14833 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14838 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14851 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14859 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14861 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14880 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14903 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14909 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14917 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14936 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14967 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14979 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14992 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14994 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14999 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15005 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15006 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15008 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15009 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15016 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 15034 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 15061 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15129 | 62 | — | 0230-area.js |
| syncAreaBox | 15192 | 8 | — | 0230-area.js |
| setAreaOpen | 15202 | 11 | — | 0230-area.js |
| revToggled | 15215 | 11 | — | 0230-area.js |
| revFailed | 15234 | 6 | — | 0230-area.js |
| revLit | 15240 | 1 | — | 0230-area.js |
| revTo3d | 15241 | 25 | — | 0230-area.js |
| revHint | 15268 | 13 | — | 0230-area.js |
| revReady | 15283 | 7 | — | 0230-area.js |
| buildShapes | 15294 | 27 | — | 0230-area.js |
| buildShapes2d | 15321 | 1 | — | 0230-area.js |
| drawShape2d | 15324 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15335 | 23 | — | 0230-area.js |
| areaG | 15358 | 1 | — | 0230-area.js |
| areaTyped | 15362 | 1 | — | 0230-area.js |
| areaPairChanged | 15363 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15435 | 16 | — | 0230-area.js |
| findCrossings | 15455 | 34 | — | 0230-area.js |
| crossingsOver | 15492 | 12 | — | 0230-area.js |
| niceNumber | 15506 | 14 | — | 0230-area.js |
| short | 15520 | 1 | — | 0230-area.js |
| numberPart | 15522 | 4 | — | 0230-area.js |
| splitRoots | 15527 | 8 | — | 0230-area.js |
| computeArea | 15538 | 11 | — | 0230-area.js |
| areaKey | 15550 | 4 | — | 0230-area.js |
| showAreaMode | 15554 | 7 | — | 0230-area.js |
| setAreaMode | 15561 | 11 | — | 0230-area.js |
| revealArea | 15573 | 9 | — | 0230-area.js |
| computeAreaOnly | 15583 | 75 | — | 0230-area.js |
| seriesY | 15660 | 11 | — | 0230-area.js |
| drawArea | 15671 | 88 | — | 0230-area.js |
| fmtK | 15760 | 5 | — | 0230-area.js |
| revState | 15766 | 4 | — | 0230-area.js |
| revUndoable | 15770 | 12 | — | 0230-area.js |
| revRestore | 15782 | 7 | — | 0230-area.js |
| revOpen | 15790 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15809 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15810 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15812 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15817 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15829 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15832 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15846 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15880 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15887 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15895 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15915 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15925 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15929 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15984 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15986 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16124 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16151 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16232 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16376 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16408 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16421 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16437 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16438 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16440 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16452 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16465 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16472 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16476 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16487 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16693 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16710 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16876 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16894 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16897 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16921 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16941 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16948 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16973 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16986 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17052 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17166 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17201 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17214 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17244 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17266 | 1 | — | 0260-volume.js |
| shapeTo3d | 17268 | 7 | — | 0260-volume.js |
| buildVolume3d | 17275 | 143 | — | 0260-volume.js |
| volumeAuto | 17420 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17432 | 6 | — | 0260-volume.js |
| drawSphere | 17440 | 25 | — | 0260-volume.js |
| clearVolume | 17466 | 8 | — | 0260-volume.js |
| setVolumeShade | 17476 | 15 | — | 0260-volume.js |
| solidNow | 17499 | 7 | — | 0260-volume.js |
| showSolidValues | 17506 | 17 | — | 0260-volume.js |
| solidRefresh | 17524 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17529 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17536 | 30 | — | 0260-volume.js |
| volumeSetup | 17567 | 10 | — | 0260-volume.js |
| realRegion | 17587 | 10 | — | 0260-volume.js |
| findRealRegion | 17597 | 58 | — | 0260-volume.js |
| signChanges | 17656 | 9 | — | 0260-volume.js |
| polar | 17665 | 1 | — | 0260-volume.js |
| regionExpr | 17668 | 6 | — | 0260-volume.js |
| regionNumeric | 17676 | 10 | — | 0260-volume.js |
| regionDigits | 17687 | 1 | — | 0260-volume.js |
| regionExact | 17693 | 1 | — | 0260-volume.js |
| regionIntegral | 17696 | 9 | — | 0260-volume.js |
| aboutValue | 17706 | 1 | — | 0260-volume.js |
| computeVolume | 17709 | 32 | — | 0260-volume.js |
| encOffer | 17744 | 9 | — | 0260-volume.js |
| computeSurface | 17755 | 64 | — | 0260-volume.js |
| encD | 17842 | 1 | — | 0260-volume.js |
| encGrid | 17844 | 5 | — | 0260-volume.js |
| encParts | 17850 | 22 | — | 0260-volume.js |
| encEdge | 17874 | 14 | — | 0260-volume.js |
| nearSimples | 17889 | 12 | — | 0260-volume.js |
| nearSimple | 17901 | 1 | — | 0260-volume.js |
| shiftSq | 17903 | 1 | — | 0260-volume.js |
| encValues | 17905 | 1 | — | 0260-volume.js |
| encRound | 17907 | 39 | — | 0260-volume.js |
| encRect | 17948 | 33 | — | 0260-volume.js |
| encSum | 17983 | 28 | — | 0260-volume.js |
| encNumeric | 18013 | 6 | — | 0260-volume.js |
| encText | 18020 | 12 | — | 0260-volume.js |
| encExpr | 18034 | 13 | — | 0260-volume.js |
| encIntegral | 18049 | 20 | — | 0260-volume.js |
| encRegion | 18072 | 34 | — | 0260-volume.js |
| computeEnclosed | 18107 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18197 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18198 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18211 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18223 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18244 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18246 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18345 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18417 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18434 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18434 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18436 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18443 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18458 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18466 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18472 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18506 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18516 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18528 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18612 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18618 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18627 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18700 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18702 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18711 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18736 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18767 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18833 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18853 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18866 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18877 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18878 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18884 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18934 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18935 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18941 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18965 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18974 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19005 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19012 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19015 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19022 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19040 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19044 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19068 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19075 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19080 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19081 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19265 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19278 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19328 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19336 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19352 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19386 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19404 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19405 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19412 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19418 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19430 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19435 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19450 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19469 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19490 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19540 | 10 | — | 0290-3d-plot-1.js |
| labText | 19551 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19554 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19555 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19566 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19581 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19586 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19605 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19620 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19649 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19651 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19653 | 1 | — | 0290-3d-plot-1.js |
| digits | 19655 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19665 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19669 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19676 | 29 | — | 0290-3d-plot-1.js |
| digText | 19706 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19715 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19717 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19719 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19723 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19735 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19815 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19824 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19840 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19847 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20020 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20047 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20076 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20097 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20109 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20122 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20135 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20195 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20198 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20227 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20305 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20336 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20378 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20424 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20431 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20437 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20446 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20451 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20457 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20458 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20459 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20463 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20464 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20465 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20473 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20525 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20549 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20606 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20636 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20667 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20691 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20698 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20753 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20760 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20971 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20990 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21033 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21036 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21037 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21039 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21043 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21049 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21164 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21213 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21233 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21368 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21381 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21438 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21559 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21724 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21767 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21967 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21988 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21990 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22001 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22020 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22051 | 1 | — | 0310-3d-plot-3.js |
| pp | 22053 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22056 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22063 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22073 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22080 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22118 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22158 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22166 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22173 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22203 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22205 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22212 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22229 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22243 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22318 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22433 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22503 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22532 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22585 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22610 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22669 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22681 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22933 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22937 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23720 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23733 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23754 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23785 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24005 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24006 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24008 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24017 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24018 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24020 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24023 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24024 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24030 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24041 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24042 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24055 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24088 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24102 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24122 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24145 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24169 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24190 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24205 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24225 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24251 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24261 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24284 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24297 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24323 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24853 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24859 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24861 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24880 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24938 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24942 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24948 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24956 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24968 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25171 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25174 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25177 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25178 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25179 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25205 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25212 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25224 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25233 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25253 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25276 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25282 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25286 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25305 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25343 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25387 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25421 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25423 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25424 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25430 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25432 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25444 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25457 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25469 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25480 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25499 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25512 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25534 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25541 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25553 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25558 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25603 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25631 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25646 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25683 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25751 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25964 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25989 | 14 | — | 0380-user-definitions.js |
| noteNames | 26004 | 10 | — | 0380-user-definitions.js |
| defineAgain | 26020 | 26 | — | 0380-user-definitions.js |
| renameDef | 26050 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 26059 | 1 | — | 0380-user-definitions.js |
| openDefs | 26060 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26207 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26215 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26234 | 9 | — | 0390-exchange-rates.js |
| openRates | 26243 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26277 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26287 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26288 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26297 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26308 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26318 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26362 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26383 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26395 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26408 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26421 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26422 | 28 | — | 0400-history-search-selection.js |
| selKey | 26455 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26456 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26480 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26505 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26513 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26541 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26549 | 12 | — | 0400-history-search-selection.js |
| selMore | 26561 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26634 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26639 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26651 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26652 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26668 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26677 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26702 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26727 | 12 | — | 0410-memory-keys.js |
| showMemory | 26739 | 6 | — | 0410-memory-keys.js |
| memOp | 26751 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26768 | 3 | — | 0410-memory-keys.js |
| memAdd | 26771 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26821 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26838 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26848 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26854 | 5 | — | 0420-what-is-new.js |
| closeNews | 26861 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26862 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26907 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26930 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26931 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26934 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26945 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26947 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26976 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26986 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26991 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27000 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27050 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27052 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27068 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27077 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27086 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27104 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27126 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27144 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27153 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27170 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27173 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27179 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27188 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27198 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27209 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27233 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27254 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27255 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27269 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27275 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27281 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27296 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27400 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27407 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27435 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27441 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27450 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27457 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27466 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27471 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27476 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27477 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27478 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27487 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27492 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27503 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27510 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27534 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27537 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27554 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27585 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27592 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27595 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27598 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27602 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27613 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27632 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27851 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27869 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27871 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27879 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27882 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27891 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27898 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27905 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27933 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27934 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27938 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27950 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27964 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28026 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28059 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 28148 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28161 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28194 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28257 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28259 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28295 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28302 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28304 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28305 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28307 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28307 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28308 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28310 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28312 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28313 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28316 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28320 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28320 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28322 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28323 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28324 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28326 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28328 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28341 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28347 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28350 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28351 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28355 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28416 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28426 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28436 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28539 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28614 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28664 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28737 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28777 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28782 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28788 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28846 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28853 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28855 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28875 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28876 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28877 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28879 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28882 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28883 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28929 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28944 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28948 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28954 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28960 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29006 | 1 | — | 0450-conversion.js |
| fuelFrom | 29007 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29010 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29029 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29031 | 5 | — | 0460-statistics-1.js |
| statNum | 29037 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29052 | 5 | — | 0460-statistics-1.js |
| statVal | 29061 | 4 | — | 0460-statistics-1.js |
| statPlain | 29073 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29084 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29096 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29108 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29121 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29128 | 4 | — | 0460-statistics-1.js |
| statMedian | 29138 | 1 | — | 0460-statistics-1.js |
| statSum | 29142 | 5 | — | 0460-statistics-1.js |
| statOne | 29148 | 17 | — | 0460-statistics-1.js |
| allSame | 29168 | 1 | — | 0460-statistics-1.js |
| statLine | 29171 | 17 | — | 0460-statistics-1.js |
| statR2 | 29190 | 10 | — | 0460-statistics-1.js |
| statModels | 29201 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29320 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29330 | 14 | — | 0460-statistics-1.js |
| slipKey | 29372 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29374 | 155 | — | 0460-statistics-1.js |
| importDecode | 29544 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29561 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29582 | 7 | — | 0460-statistics-1.js |
| importParse | 29590 | 33 | — | 0460-statistics-1.js |
| importFailText | 29623 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29634 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29649 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29724 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29748 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29754 | 2 | — | 0460-statistics-1.js |
| noteWord | 29758 | 1 | — | 0460-statistics-1.js |
| noteUses | 29760 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29774 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30450 | 9 | — | 0460-statistics-1.js |
| DISTS | 30460 | 7 | — | 0460-statistics-1.js |
| distCheck | 30469 | 7 | — | 0460-statistics-1.js |
| distPdf | 30477 | 14 | — | 0460-statistics-1.js |
| distMoments | 30512 | 7 | — | 0470-statistics-2.js |
| distRange | 30519 | 8 | — | 0470-statistics-2.js |
| distExpr | 30533 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30550 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30593 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30621 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30637 | 8 | — | 0470-statistics-2.js |
| tickNum | 30645 | 1 | — | 0470-statistics-2.js |
| binStep | 30649 | 10 | — | 0470-statistics-2.js |
| statPoly | 30660 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30681 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30683 | 1 | — | 0470-statistics-2.js |
| statsNow | 30689 | 1 | — | 0470-statistics-2.js |
| statsWith | 30696 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30708 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30731 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30745 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31483 | 179 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31868 | 1 | — | 0480-tools-1.js |
| toolMatches | 31869 | 6 | — | 0480-tools-1.js |
| toolTexts | 31880 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31893 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31902 | 4 | — | 0480-tools-1.js |
| toolMoment | 31911 | 1 | — | 0480-tools-1.js |
| toolCopy | 31912 | 1 | — | 0480-tools-1.js |
| toolKeep | 31913 | 1 | — | 0480-tools-1.js |
| toolMemo | 31915 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31916 | 1 | — | 0480-tools-1.js |
| itApi | 31917 | 8 | — | 0480-tools-1.js |
| loadCAD | 31926 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31932 | 4 | — | 0480-tools-1.js |
| cadApi | 31936 | 12 | — | 0480-tools-1.js |
| openCAD | 31948 | 4 | — | 0480-tools-1.js |
| pickCad | 31954 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31979 | 8 | — | 0480-tools-1.js |
| cadArrived | 31987 | 26 | — | 0480-tools-1.js |
| loadAR | 32014 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32017 | 4 | — | 0480-tools-1.js |
| arApi | 32023 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32030 | 3 | — | 0480-tools-1.js |
| loadTech | 32036 | 4 | — | 0480-tools-1.js |
| jsonOf | 32040 | 1 | — | 0480-tools-1.js |
| techApi | 32041 | 23 | — | 0480-tools-1.js |
| openTech | 32064 | 3 | — | 0480-tools-1.js |
| addToolLine | 32069 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32083 | 1 | — | 0480-tools-1.js |
| itKindOf | 32088 | 15 | — | 0480-tools-1.js |
| itWork | 32103 | 4 | — | 0480-tools-1.js |
| itPreview | 32108 | 8 | — | 0480-tools-1.js |
| itCommit | 32117 | 8 | — | 0480-tools-1.js |
| updateItBand | 32128 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32144 | 3 | — | 0480-tools-1.js |
| useTool | 32147 | 11 | — | 0480-tools-1.js |
| toolRow | 32158 | 5 | — | 0480-tools-1.js |
| openTools | 32163 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32229 | 2 | — | 0480-tools-1.js |
| PV | 32232 | 23 | — | 0480-tools-1.js |
| PHYS | 32257 | 144 | — | 0480-tools-1.js |
| sigDigits | 32402 | 8 | — | 0480-tools-1.js |
| sigRound | 32412 | 13 | — | 0480-tools-1.js |
| unitShow | 32426 | 1 | — | 0480-tools-1.js |
| supNum | 32427 | 1 | — | 0480-tools-1.js |
| unitDim | 32430 | 8 | — | 0480-tools-1.js |
| physValue | 32440 | 14 | — | 0480-tools-1.js |
| physParse | 32455 | 6 | — | 0480-tools-1.js |
| physSolve | 32462 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32503 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32704 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32705 | 1 | — | 0480-tools-1.js |
| prRng | 32708 | 5 | — | 0480-tools-1.js |
| prGcd | 32713 | 1 | — | 0480-tools-1.js |
| prQ | 32714 | 1 | — | 0480-tools-1.js |
| prQtext | 32715 | 1 | — | 0480-tools-1.js |
| prPoly | 32718 | 9 | — | 0480-tools-1.js |
| prMake | 32728 | 75 | — | 0480-tools-1.js |
| prSteps | 32804 | 1 | — | 0480-tools-1.js |
| prAsk | 32805 | 6 | — | 0480-tools-1.js |
| prAnswer | 32812 | 8 | — | 0480-tools-1.js |
| prParts | 32821 | 7 | — | 0480-tools-1.js |
| prJudge | 32829 | 23 | — | 0480-tools-1.js |
| prHint | 32853 | 11 | — | 0480-tools-1.js |
| prRedo | 32864 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32865 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32866 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32870 | 2 | — | 0480-tools-1.js |
| prIsIT | 32872 | 1 | — | 0480-tools-1.js |
| prSub | 32873 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32874 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32875 | 76 | — | 0480-tools-1.js |
| prAskIT | 32951 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32977 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32989 | 18 | — | 0480-tools-1.js |
| prHintIT | 33008 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33036 | 32 | — | 0480-tools-1.js |
| itGoName | 33184 | 6 | — | 0490-tools-2.js |
| itGo | 33190 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33195 | 23 | — | 0490-tools-2.js |
| openITIndex | 33218 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33232 | 13 | — | 0490-tools-2.js |
| prPrint | 33245 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33255 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33365 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33449 | 1 | — | 0490-tools-2.js |
| cardOf | 33458 | 1 | — | 0490-tools-2.js |
| levelName | 33459 | 1 | — | 0490-tools-2.js |
| openLearn | 33460 | 30 | — | 0490-tools-2.js |
| cardGraph | 33491 | 34 | — | 0490-tools-2.js |
| cardExample | 33529 | 18 | — | 0490-tools-2.js |
| cardSection | 33547 | 1 | — | 0490-tools-2.js |
| symLearned | 33564 | 1 | — | 0490-tools-2.js |
| symDictInto | 33565 | 26 | — | 0490-tools-2.js |
| symExample | 33595 | 7 | — | 0490-tools-2.js |
| symSlider | 33603 | 25 | — | 0490-tools-2.js |
| openSymCard | 33629 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33656 | 33 | — | 0490-tools-2.js |
| openCard | 33690 | 34 | — | 0490-tools-2.js |
| autoArgs | 33725 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33735 | 27 | — | 0490-tools-2.js |
| keyWhere | 33766 | 8 | — | 0490-tools-2.js |
| howShown | 33774 | 1 | — | 0490-tools-2.js |
| howGo | 33775 | 1 | — | 0490-tools-2.js |
| howRow | 33776 | 9 | — | 0490-tools-2.js |
| cardForLine | 33786 | 24 | — | 0490-tools-2.js |
| cardKeys | 33811 | 1 | — | 0490-tools-2.js |
| cardHow | 33816 | 7 | — | 0490-tools-2.js |
| lsE | 33824 | 1 | — | 0490-tools-2.js |
| lsS | 33825 | 1 | — | 0490-tools-2.js |
| lessonFill | 33836 | 10 | — | 0490-tools-2.js |
| prHow | 33847 | 1 | — | 0490-tools-2.js |
| unitSheet | 33850 | 10 | — | 0490-tools-2.js |
| newestLine | 33863 | 1 | — | 0490-tools-2.js |
| openToolId | 33864 | 1 | — | 0490-tools-2.js |
| open3dTry | 33865 | 7 | — | 0490-tools-2.js |
| needLine | 33872 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33873 | 36 | — | 0490-tools-2.js |
| openAppCard | 33909 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33928 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33933 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33941 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33953 | 8 | — | 0500-lists.js |
| openLists | 33961 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33971 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34037 | 2 | — | 0510-result-actions.js |
| copyActs | 34039 | 1 | — | 0510-result-actions.js |
| valueSheet | 34040 | 6 | — | 0510-result-actions.js |
| resultSheet | 34054 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34067 | 7 | — | 0510-result-actions.js |
| keepResult | 34081 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34254 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34459 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34496 | 11 | — | 0520-settings.js |
| fitBar | 34513 | 8 | — | 0520-settings.js |
| fitEntry | 34531 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34547 | 10 | — | 0520-settings.js |
| precisionSheet | 34558 | 14 | — | 0520-settings.js |
| cycle | 34572 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34598 | 5 | — | 0530-about.js |
| shareApp | 34604 | 6 | — | 0530-about.js |
| sendFeedback | 34612 | 9 | — | 0530-about.js |
| openAbout | 34621 | 51 | — | 0530-about.js |
| loadLicenses | 34673 | 10 | — | 0530-about.js |
| openLicenses | 34683 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34713 | 1 | — | 0540-pro.js |
| proPrompt | 34719 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34756 | 5 | — | 0540-pro.js |
| openTerms | 34764 | 1 | — | 0540-pro.js |
| cautionLine | 34770 | 4 | — | 0540-pro.js |
| joinSentences | 34775 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34780 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34792 | 1 | — | 0540-pro.js |
| PRO_LINE | 34794 | 24 | — | 0540-pro.js |
| PRO_INFO | 34819 | 32 | — | 0540-pro.js |
| proFeatures | 34855 | 7 | — | 0540-pro.js |
| proIco | 34885 | 6 | — | 0540-pro.js |
| freeFeatures | 34892 | 6 | — | 0540-pro.js |
| openPro | 34898 | 7 | — | 0540-pro.js |
| proStrip | 34909 | 18 | — | 0540-pro.js |
| fillPro | 34927 | 78 | — | 0540-pro.js |
| buyPro | 35005 | 4 | — | 0540-pro.js |
| restorePro | 35009 | 5 | — | 0540-pro.js |
| proChanged | 35015 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35031 | 30 | — | 0550-export.js |
| plainNumber | 35066 | 4 | — | 0550-export.js |
| clearHistImport | 35078 | 4 | histImport | 0550-export.js |
| importHistory | 35082 | 6 | histImport | 0550-export.js |
| csvContext | 35103 | 6 | — | 0550-export.js |
| readContext | 35109 | 13 | — | 0550-export.js |
| mapSnapshot | 35122 | 1 | — | 0550-export.js |
| fitFormOk | 35127 | 1 | — | 0550-export.js |
| histArith | 35133 | 28 | — | 0550-export.js |
| histValueOk | 35161 | 1 | — | 0550-export.js |
| histDec | 35169 | 1 | — | 0550-export.js |
| histKindCell | 35177 | 1 | — | 0550-export.js |
| histValueCell | 35184 | 1 | — | 0550-export.js |
| histSolFits | 35187 | 9 | — | 0550-export.js |
| histValueFits | 35199 | 21 | — | 0550-export.js |
| histToolFromFile | 35224 | 15 | — | 0550-export.js |
| histKeyExpr | 35240 | 1 | — | 0550-export.js |
| histFromComma | 35242 | 7 | — | 0550-export.js |
| histFromFile | 35253 | 6 | — | 0550-export.js |
| histExprFromFile | 35262 | 4 | — | 0550-export.js |
| histMinute | 35268 | 1 | — | 0550-export.js |
| histFileSame | 35281 | 23 | — | 0550-export.js |
| histAnswerKey | 35307 | 6 | — | 0550-export.js |
| histSameLine | 35316 | 2 | — | 0550-export.js |
| renumberRead | 35322 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35337 | 6 | — | 0550-export.js |
| parseHistoryFile | 35344 | 91 | — | 0550-export.js |
| histCsvKey | 35460 | 1 | — | 0550-export.js |
| readHistoryFile | 35469 | 85 | histPinned | 0550-export.js |
| historyFileText | 35558 | 1 | — | 0550-export.js |
| exportHistory | 35561 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35592 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35597 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35605 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35615 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35621 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35630 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35648 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35678 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35701 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35708 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35743 | 7 | — | 0570-back-pause.js |
| resetKeys | 35754 | 5 | — | 0570-back-pause.js |
| resetSheet | 35759 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35784 | 12 | — | 0570-back-pause.js |
| undoReady | 35798 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35802 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35804 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35807 | 7 | — | 0570-back-pause.js |
| resetAll | 35814 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35844 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35853 | 23 | — | 0570-back-pause.js |
| defsOf | 35876 | 1 | — | 0570-back-pause.js |
| namesGone | 35878 | 10 | — | 0570-back-pause.js |
| putBackLater | 35891 | 7 | — | 0570-back-pause.js |
| lostSheet | 35900 | 10 | — | 0570-back-pause.js |
| resetUndo | 35910 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35971 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35980 | 4 | — | 0570-back-pause.js |
| plainObj | 35984 | 1 | — | 0570-back-pause.js |
| keptInner | 35986 | 1 | — | 0570-back-pause.js |
| nameOk | 35988 | 1 | — | 0570-back-pause.js |
| textOk | 35989 | 1 | — | 0570-back-pause.js |
| defVarOk | 35990 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35991 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35994 | 2 | — | 0570-back-pause.js |
| backupValue | 35997 | 57 | — | 0570-back-pause.js |
| backupCheck | 36057 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36106 | 4 | — | 0570-back-pause.js |
| utf8Size | 36131 | 10 | — | 0570-back-pause.js |
| megabytes | 36141 | 1 | — | 0570-back-pause.js |
| groupedInt | 36142 | 1 | — | 0570-back-pause.js |
| backupOver | 36144 | 35 | — | 0570-back-pause.js |
| backupData | 36180 | 24 | — | 0570-back-pause.js |
| backupExport | 36204 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36241 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36255 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36273 | 13 | — | 0570-back-pause.js |
| backupArrived | 36287 | 7 | — | 0570-back-pause.js |
| backupSheet | 36295 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36325 | 1 | — | 0570-back-pause.js |
| defineEach | 36327 | 12 | — | 0570-back-pause.js |
| backupApply | 36339 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36390 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36391 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36424 | 3 | — | 0580-boot.js |
| activeSkin | 36427 | 1 | — | 0580-boot.js |
| skinFace | 36429 | 6 | — | 0580-boot.js |
| openSettingAt | 36436 | 8 | — | 0580-boot.js |
| openThemes | 36445 | 5 | — | 0580-boot.js |
| closeSkinTip | 36455 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36456 | 21 | skinTip | 0580-boot.js |
| tellBars | 36480 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36490 | 7 | — | 0580-boot.js |
| addKeyHint | 36498 | 4 | — | 0580-boot.js |
| syncKeyHints | 36502 | 6 | — | 0580-boot.js |
| fitKeyHints | 36510 | 13 | — | 0580-boot.js |
| applyTheme | 36524 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36555 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36579 | 20 | — | 0580-boot.js |
| chooseLanguage | 36602 | 5 | — | 0580-boot.js |
| langAutoLabel | 36608 | 5 | — | 0580-boot.js |
| langAutoNote | 36613 | 1 | — | 0580-boot.js |
| setLanguage | 36614 | 25 | — | 0580-boot.js |
| boot | 36663 | 28 | — | 0580-boot.js |
| startupMark | 36696 | 8 | — | 0580-boot.js |
| startEngine | 36704 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
