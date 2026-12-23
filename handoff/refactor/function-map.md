# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,705、ページの関数の一番上の関数 1,607、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22856 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30686 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29715 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24243 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5154 | 254 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22600 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25679 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27571 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSettings | 34198 | 205 | settings | 0520-settings.js |
| openPlot | 13490 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16409 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24895 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21686 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32446 | 193 | tools | 0480-tools-1.js |
| openWhole | 8932 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19004 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31424 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20679 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19770 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16632 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21478 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29315 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11237 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25996 | 147 | user definitions | 0380-user-definitions.js |
| PHYS | 32200 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17195 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16154 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15907 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14193 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21152 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11399 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1686 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2677 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27805 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1560 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10662 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1693 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2183 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2418 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26170 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8062 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2642 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26298 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29588 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1690 | 46 | 2 | keepLine, releaseKept |
| histSel | 1668 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1695 | 7 | 2 | liveCell, liveCellOff |
| page | 1977 | 7 | 2 | setPage, settingsChanged |
| sugData | 12313 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36333 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1668 | 4 | 2 | closeNews, showNews |
| memory | 1670 | 4 | 2 | memAdd, memOp |
| fromBand | 1696 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 537 | 3 | 2 | ansAgain, ansBack |
| committing | 5131 | 3 | 2 | commit, commitWork |
| stopping | 5131 | 3 | 2 | commit, commitWork |
| skinTip | 36398 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1668 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1695 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1766 | 2 | 2 | autoFold, foldKeys |
| refitT | 755 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 836 | 1 | 2 | openSettings, saveSettings |
| livePending | 1694 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5131 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11772 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12313 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35019 | 1 | 2 | clearHistImport, importHistory |
| S | 804 | 80 | 1 | openSettings |
| NF | 875 | 45 | 1 | applyNumFmt |
| commaMode | 875 | 35 | 1 | applyNumFmt |
| engineReady | 3237 | 11 | 1 | startEngine |
| ansNos | 1577 | 8 | 1 | setAnsNos |
| PRO | 1126 | 6 | 1 | proChanged |
| keysFolded | 2227 | 6 | 1 | foldKeys |
| dualKeys | 2183 | 5 | 1 | applyDualKeys |
| histTouching | 1709 | 4 | 1 | histTouchEnd |
| rpnKeys | 2136 | 4 | 1 | buildKeypad |
| digitsSeen | 27015 | 4 | 1 | digitsMark |
| histReveal | 1699 | 3 | 1 | revealHistLine |
| pinch | 1826 | 3 | 1 | bindPinch |
| engineName | 34532 | 3 | 1 | startEngine |
| toastTimer | 347 | 2 | 1 | toast |
| ansFromPage | 547 | 2 | 1 | setAnsFromPage |
| liveRes | 1694 | 2 | 1 | showPreview |
| progEl | 2355 | 2 | 1 | progBand |
| previewTimer | 3237 | 2 | 1 | exprChanged |
| busyTimer | 5131 | 2 | 1 | commitWork |
| flashTimer | 5429 | 2 | 1 | flashRecorded |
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
| setAnsFromPage | 553 | 1 | ansFromPage | 0030-bridge.js |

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
| barsProblem | 1075 | 5 | — | 0050-number-format.js |
| formatProblem | 1081 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1127 | 8 | — | 0060-pro.js |
| proOffered | 1135 | 1 | — | 0060-pro.js |
| hasPro | 1136 | 1 | — | 0060-pro.js |
| proGate | 1207 | 6 | — | 0060-pro.js |
| maxPrecision | 1213 | 1 | — | 0060-pro.js |
| try3dLeft | 1223 | 4 | — | 0060-pro.js |
| can3d | 1227 | 1 | — | 0060-pro.js |
| may3d | 1229 | 1 | — | 0060-pro.js |
| open3dOk | 1231 | 6 | — | 0060-pro.js |
| startTry3d | 1237 | 6 | — | 0060-pro.js |
| endTry3d | 1244 | 7 | — | 0060-pro.js |
| showTry3d | 1251 | 1 | — | 0060-pro.js |
| trycadLeft | 1256 | 1 | — | 0060-pro.js |
| trycadMark | 1260 | 1 | — | 0060-pro.js |
| trycadWasOn | 1261 | 1 | — | 0060-pro.js |
| cadOk | 1262 | 12 | — | 0060-pro.js |
| endTrycad | 1274 | 6 | — | 0060-pro.js |
| left3d | 1282 | 6 | — | 0060-pro.js |
| reviewApi | 1312 | 4 | — | 0060-pro.js |
| reviewRec | 1316 | 1 | — | 0060-pro.js |
| installTime | 1324 | 6 | — | 0060-pro.js |
| reviewWhy | 1331 | 22 | — | 0060-pro.js |
| reviewMoment | 1354 | 6 | — | 0060-pro.js |
| askReview | 1360 | 6 | — | 0060-pro.js |
| reviewNote | 1366 | 1 | — | 0060-pro.js |
| noteUse | 1372 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1377 | 9 | — | 0060-pro.js |
| reviewDone | 1387 | 7 | — | 0060-pro.js |
| decimalsOnly | 1401 | 1 | — | 0060-pro.js |
| optsFor | 1402 | 4 | — | 0060-pro.js |
| addNotes | 1409 | 4 | — | 0060-pro.js |
| exactBeside | 1416 | 4 | — | 0060-pro.js |
| plainerForms | 1420 | 17 | — | 0060-pro.js |
| engineOpts | 1437 | 7 | — | 0060-pro.js |
| timeLimit | 1467 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1485 | 14 | — | 0070-history.js |
| histLineCheck | 1525 | 16 | — | 0070-history.js |
| validAnsNo | 1541 | 1 | — | 0070-history.js |
| histNoOf | 1559 | 1 | — | 0070-history.js |
| numberLines | 1562 | 6 | histNo | 0070-history.js |
| ansSkip | 1576 | 1 | — | 0070-history.js |
| setAnsNos | 1585 | 4 | ansNos | 0070-history.js |
| ansOf | 1591 | 13 | — | 0070-history.js |
| ansFollowHistory | 1606 | 12 | — | 0070-history.js |
| ansNowIndex | 1619 | 6 | — | 0070-history.js |
| toAsk | 1640 | 1 | — | 0070-history.js |
| askUses | 1641 | 16 | — | 0070-history.js |
| saveHistoryNow | 1658 | 1 | — | 0070-history.js |
| trimHistory | 1661 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1720 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1726 | 1 | — | 0080-elements-1.js |
| histUser | 1727 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1728 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1754 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1769 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1780 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1802 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1808 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1827 | 1 | — | 0080-elements-1.js |
| pinchApply | 1830 | 9 | — | 0080-elements-1.js |
| freezeLong | 1843 | 9 | — | 0080-elements-1.js |
| thawLong | 1852 | 1 | — | 0080-elements-1.js |
| bindPinch | 1853 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1963 | 1 | — | 0080-elements-1.js |
| makeKey | 2002 | 44 | — | 0080-elements-1.js |
| bindPress | 2049 | 26 | — | 0080-elements-1.js |
| openVarPop | 2078 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2092 | 1 | — | 0080-elements-1.js |
| symPage | 2096 | 23 | — | 0080-elements-1.js |
| symFields | 2120 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2137 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2185 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2208 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2209 | 12 | — | 0080-elements-1.js |
| foldKeys | 2228 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2244 | 35 | — | 0080-elements-1.js |
| setPage | 2279 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2292 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2305 | 9 | — | 0080-elements-1.js |
| progOn | 2325 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2326 | 4 | — | 0080-elements-1.js |
| progType | 2331 | 7 | — | 0080-elements-1.js |
| progInt | 2339 | 5 | — | 0080-elements-1.js |
| progParts | 2344 | 11 | — | 0080-elements-1.js |
| progBand | 2356 | 10 | progEl | 0080-elements-1.js |
| progSave | 2366 | 1 | — | 0080-elements-1.js |
| rpnClean | 2382 | 9 | — | 0080-elements-1.js |
| rpnItem | 2392 | 8 | — | 0080-elements-1.js |
| rpnLine | 2401 | 1 | — | 0080-elements-1.js |
| rpnFill | 2403 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2410 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2417 | 1 | — | 0080-elements-1.js |
| rpnSave | 2419 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2420 | 1 | — | 0080-elements-1.js |
| rpnKey | 2424 | 7 | — | 0080-elements-1.js |
| rpnArg | 2434 | 14 | — | 0080-elements-1.js |
| rpnWork | 2451 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2461 | 1 | — | 0080-elements-1.js |
| rpnTake | 2462 | 15 | — | 0080-elements-1.js |
| rpnOp | 2477 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2502 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2513 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2524 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2530 | 7 | — | 0080-elements-1.js |
| rpnShown | 2541 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2554 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2585 | 6 | — | 0080-elements-1.js |
| progRefresh | 2592 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2597 | 37 | — | 0080-elements-1.js |
| offerUndo | 2643 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2648 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2666 | 8 | — | 0080-elements-1.js |
| tgt | 2678 | 1 | — | 0080-elements-1.js |
| targetChanged | 2679 | 1 | — | 0080-elements-1.js |
| boxSelected | 2681 | 1 | — | 0080-elements-1.js |
| insert | 2682 | 32 | — | 0080-elements-1.js |
| naturalKey | 2719 | 17 | — | 0080-elements-1.js |
| naturalMove | 2738 | 11 | — | 0080-elements-1.js |
| mlOn | 2756 | 1 | — | 0080-elements-1.js |
| mlSetup | 2767 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2796 | 1 | — | 0080-elements-1.js |
| mlFromField | 2799 | 12 | — | 0080-elements-1.js |
| mlChanged | 2812 | 12 | — | 0080-elements-1.js |
| mlWords | 2825 | 5 | — | 0080-elements-1.js |
| mlTeX | 2835 | 15 | — | 0080-elements-1.js |
| mlInsert | 2851 | 11 | — | 0080-elements-1.js |
| mlAction | 2863 | 9 | — | 0080-elements-1.js |
| action | 2872 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2962 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3080 | 14 | — | 0080-elements-1.js |
| autosize | 3094 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3116 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3123 | 15 | — | 0080-elements-1.js |
| revealX | 3138 | 15 | — | 0080-elements-1.js |
| focusExpr | 3153 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3171 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3204 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3220 | 7 | — | 0090-elements-2.js |
| normalizeField | 3227 | 7 | — | 0090-elements-2.js |
| noteField | 3244 | 9 | — | 0090-elements-2.js |
| stepField | 3253 | 13 | — | 0090-elements-2.js |
| syncTyping | 3268 | 1 | — | 0090-elements-2.js |
| exprChanged | 3269 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3290 | 1 | — | 0090-elements-2.js |
| asRead | 3291 | 1 | — | 0090-elements-2.js |
| treeProblem | 3293 | 16 | — | 0090-elements-2.js |
| isOpen | 3310 | 1 | — | 0090-elements-2.js |
| updateMathView | 3314 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3344 | 8 | — | 0090-elements-2.js |
| mathMarks | 3355 | 9 | — | 0090-elements-2.js |
| naturalSource | 3367 | 8 | — | 0090-elements-2.js |
| revealAt | 3375 | 10 | — | 0090-elements-2.js |
| revealIn | 3386 | 5 | — | 0090-elements-2.js |
| inputNotes | 3423 | 74 | — | 0090-elements-2.js |
| withNotes | 3499 | 10 | — | 0090-elements-2.js |
| previewFor | 3511 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3536 | 9 | — | 0090-elements-2.js |
| previewRefs | 3548 | 9 | — | 0090-elements-2.js |
| runPreview | 3557 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3594 | 16 | — | 0090-elements-2.js |
| shownText | 3611 | 6 | — | 0090-elements-2.js |
| displayResult | 3617 | 6 | — | 0090-elements-2.js |
| copyResultText | 3625 | 5 | — | 0090-elements-2.js |
| latexOf | 3633 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3667 | 20 | — | 0090-elements-2.js |
| ungroupText | 3689 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3695 | 4 | — | 0090-elements-2.js |
| resultText | 3699 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3710 | 40 | — | 0090-elements-2.js |
| supText | 3763 | 1 | — | 0090-elements-2.js |
| topApprox | 3765 | 13 | — | 0090-elements-2.js |
| resultLines | 3779 | 7 | — | 0090-elements-2.js |
| hasUnits | 3787 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3793 | 7 | — | 0090-elements-2.js |
| numberNodes | 3803 | 41 | — | 0090-elements-2.js |
| plainInto | 3845 | 14 | — | 0090-elements-2.js |
| groupText | 3865 | 14 | — | 0090-elements-2.js |
| mathWords | 3883 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3947 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3978 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4015 | 7 | — | 0090-elements-2.js |
| showResult | 4022 | 20 | — | 0090-elements-2.js |
| showReply | 4042 | 1 | — | 0090-elements-2.js |
| fitLines | 4045 | 27 | — | 0090-elements-2.js |
| isMathWord | 4075 | 1 | — | 0090-elements-2.js |
| mathResult | 4078 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4218 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4219 | 6 | — | 0090-elements-2.js |
| localMessage | 4225 | 13 | — | 0090-elements-2.js |
| sayable | 4246 | 1 | — | 0090-elements-2.js |
| POLE | 4247 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4248 | 1 | — | 0090-elements-2.js |
| typedCall | 4250 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4254 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4265 | 1 | — | 0100-giac-1.js |
| casKind | 4269 | 4 | — | 0100-giac-1.js |
| lateReply | 4273 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4275 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4286 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4287 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4297 | 7 | — | 0100-giac-1.js |
| casHint | 4305 | 13 | — | 0100-giac-1.js |
| casLoad | 4321 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4325 | 9 | — | 0100-giac-1.js |
| casFailText | 4336 | 1 | — | 0100-giac-1.js |
| casPlain | 4343 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4344 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4349 | 6 | — | 0100-giac-1.js |
| casSame | 4357 | 5 | — | 0100-giac-1.js |
| casNum | 4378 | 7 | — | 0100-giac-1.js |
| casClose | 4387 | 4 | — | 0100-giac-1.js |
| ckVerdict | 4391 | 1 | — | 0100-giac-1.js |
| listOf | 4392 | 1 | — | 0100-giac-1.js |
| casCheck | 4393 | 106 | — | 0100-giac-1.js |
| casBoolNum | 4500 | 4 | — | 0100-giac-1.js |
| casDefinite | 4509 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4561 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4591 | 21 | — | 0100-giac-1.js |
| topSplit | 4613 | 9 | — | 0100-giac-1.js |
| casAngled | 4627 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4633 | 12 | — | 0100-giac-1.js |
| casSigned | 4648 | 9 | — | 0100-giac-1.js |
| casTry | 4657 | 132 | casUsed | 0100-giac-1.js |
| withGiac | 4794 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4815 | 57 | — | 0100-giac-1.js |
| whyNone | 4873 | 6 | — | 0100-giac-1.js |
| topArgs | 4880 | 10 | — | 0100-giac-1.js |
| orderNote | 4894 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4897 | 1 | — | 0100-giac-1.js |
| engineForm | 4898 | 1 | — | 0100-giac-1.js |
| exactAgain | 4909 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4920 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4958 | 15 | — | 0100-giac-1.js |
| quantityName | 4973 | 1 | — | 0100-giac-1.js |
| dimText | 4975 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4987 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4992 | 25 | — | 0100-giac-1.js |
| showPreview | 5025 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5037 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5038 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5039 | 36 | — | 0100-giac-1.js |
| inchHint | 5078 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5089 | 1 | — | 0100-giac-1.js |
| symbolNote | 5092 | 20 | — | 0100-giac-1.js |
| inchNote | 5112 | 11 | — | 0100-giac-1.js |
| cutMessage | 5124 | 6 | — | 0100-giac-1.js |
| commit | 5142 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5154 | 254 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5423 | 1 | — | 0100-giac-1.js |
| keptStale | 5424 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5426 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5430 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5437 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5481 | 19 | — | 0100-giac-1.js |
| releaseKept | 5502 | 31 | kept | 0100-giac-1.js |
| keptCut | 5539 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5587 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5611 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5621 | 16 | — | 0100-giac-1.js |
| definitionMade | 5637 | 30 | — | 0100-giac-1.js |
| setInput | 5667 | 9 | — | 0100-giac-1.js |
| hasAns | 5682 | 1 | — | 0110-giac-2.js |
| ansResolved | 5683 | 13 | — | 0110-giac-2.js |
| ansAgain | 5701 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5725 | 7 | — | 0110-giac-2.js |
| announce | 5757 | 7 | — | 0110-giac-2.js |
| formBoxes | 5790 | 1 | — | 0110-giac-2.js |
| cfRow | 5792 | 1 | — | 0110-giac-2.js |
| cfCol | 5793 | 1 | — | 0110-giac-2.js |
| cfOp | 5794 | 1 | — | 0110-giac-2.js |
| cfBig | 5795 | 1 | — | 0110-giac-2.js |
| cfT | 5796 | 1 | — | 0110-giac-2.js |
| cfLbl | 5797 | 1 | — | 0110-giac-2.js |
| textWidth | 5897 | 1 | — | 0110-giac-2.js |
| cfTeX | 5899 | 1 | — | 0110-giac-2.js |
| renderTeX | 5900 | 4 | — | 0110-giac-2.js |
| scanBox | 5908 | 11 | — | 0110-giac-2.js |
| boxText | 5920 | 5 | — | 0110-giac-2.js |
| isName | 5925 | 1 | — | 0110-giac-2.js |
| asUnknown | 5928 | 5 | — | 0110-giac-2.js |
| formUnknown | 5936 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5938 | 9 | — | 0110-giac-2.js |
| formVar | 5948 | 5 | — | 0110-giac-2.js |
| formValue | 5953 | 10 | — | 0110-giac-2.js |
| eqNames | 5964 | 4 | — | 0110-giac-2.js |
| countEq | 5968 | 1 | — | 0110-giac-2.js |
| formProblems | 5970 | 36 | — | 0110-giac-2.js |
| formMissing | 6007 | 9 | — | 0110-giac-2.js |
| openForm | 6017 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6140 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6202 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6226 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6276 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6280 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6315 | 7 | — | 0110-giac-2.js |
| showCellPos | 6322 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6327 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6355 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6365 | 1 | — | 0110-giac-2.js |
| buildEquations | 6366 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6400 | 2 | — | 0110-giac-2.js |
| removeEquation | 6402 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6413 | 6 | — | 0110-giac-2.js |
| eqSide | 6420 | 5 | — | 0110-giac-2.js |
| solveExpr | 6425 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6439 | 4 | — | 0110-giac-2.js |
| closeForm | 6443 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6455 | 4 | — | 0110-giac-2.js |
| focusBox | 6462 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6471 | 11 | — | 0110-giac-2.js |
| formEnter | 6485 | 17 | — | 0110-giac-2.js |
| formChanged | 6502 | 68 | — | 0110-giac-2.js |
| revealResult | 6574 | 14 | — | 0110-giac-2.js |
| formInsert | 6589 | 17 | — | 0110-giac-2.js |
| formCalculate | 6606 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6639 | 8 | — | 0110-giac-2.js |
| formRestore | 6647 | 8 | — | 0110-giac-2.js |
| formRemember | 6656 | 19 | — | 0110-giac-2.js |
| keepDraft | 6678 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6683 | 5 | — | 0110-giac-2.js |
| formStep | 6689 | 14 | — | 0110-giac-2.js |
| formClear | 6703 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6714 | 23 | — | 0110-giac-2.js |
| matrixCells | 6738 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6748 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6761 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6778 | 11 | — | 0110-giac-2.js |
| pasteValue | 6791 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6799 | 10 | — | 0110-giac-2.js |
| pastedValues | 6810 | 12 | — | 0110-giac-2.js |
| pasteText | 6824 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6830 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6897 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6906 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6935 | 27 | — | 0110-giac-2.js |
| parseBlock | 6962 | 17 | — | 0110-giac-2.js |
| formPaste | 6979 | 42 | — | 0110-giac-2.js |
| splitTop | 7023 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7034 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7077 | 9 | — | 0110-giac-2.js |
| hasX | 7092 | 1 | — | 0110-giac-2.js |
| r6 | 7093 | 1 | — | 0110-giac-2.js |
| eqVars | 7094 | 4 | — | 0110-giac-2.js |
| formGraphable | 7098 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7118 | 12 | — | 0110-giac-2.js |
| around | 7130 | 1 | — | 0110-giac-2.js |
| pairText | 7131 | 1 | — | 0110-giac-2.js |
| formGraph | 7132 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7216 | 11 | — | 0120-giac-3.js |
| plotSystem | 7228 | 15 | — | 0120-giac-3.js |
| matrixRows | 7254 | 15 | — | 0120-giac-3.js |
| graphRoute | 7269 | 32 | — | 0120-giac-3.js |
| graphOf | 7301 | 23 | — | 0120-giac-3.js |
| graphLabel | 7325 | 2 | — | 0120-giac-3.js |
| plottable | 7332 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7341 | 1 | — | 0120-giac-3.js |
| beforeClose | 7343 | 4 | — | 0120-giac-3.js |
| selectBox | 7349 | 17 | — | 0120-giac-3.js |
| firstPart | 7368 | 5 | — | 0120-giac-3.js |
| referenceParts | 7386 | 1 | — | 0120-giac-3.js |
| referenceText | 7387 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7388 | 1 | — | 0120-giac-3.js |
| lineRefs | 7390 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7391 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7413 | 16 | — | 0120-giac-3.js |
| rowValue | 7459 | 7 | — | 0120-giac-3.js |
| insertText | 7469 | 8 | — | 0120-giac-3.js |
| wrapValue | 7477 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7491 | 7 | — | 0120-giac-3.js |
| roundHowText | 7499 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7505 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7530 | 4 | — | 0120-giac-3.js |
| wideDec | 7537 | 1 | — | 0120-giac-3.js |
| withZeros | 7539 | 5 | — | 0120-giac-3.js |
| sureZeros | 7545 | 9 | — | 0120-giac-3.js |
| halfUlp | 7555 | 6 | — | 0120-giac-3.js |
| keptValue | 7568 | 7 | — | 0120-giac-3.js |
| applyUnc | 7577 | 12 | — | 0120-giac-3.js |
| settlePM | 7593 | 1 | — | 0120-giac-3.js |
| settleUnc | 7598 | 22 | — | 0120-giac-3.js |
| pmRight | 7637 | 1 | — | 0120-giac-3.js |
| lossKind | 7638 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7653 | 1 | — | 0120-giac-3.js |
| lossFound | 7656 | 18 | — | 0120-giac-3.js |
| settleLoss | 7676 | 31 | — | 0120-giac-3.js |
| lossPreview | 7709 | 6 | — | 0120-giac-3.js |
| decParts | 7717 | 6 | — | 0120-giac-3.js |
| sigDigits | 7724 | 1 | — | 0120-giac-3.js |
| roundSig | 7726 | 12 | — | 0120-giac-3.js |
| decAgree | 7739 | 7 | — | 0120-giac-3.js |
| curPrecision | 7747 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7751 | 1 | — | 0120-giac-3.js |
| ansBack | 7767 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7785 | 1 | — | 0120-giac-3.js |
| bigGet | 7791 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7794 | 1 | — | 0120-giac-3.js |
| bigTried | 7795 | 1 | — | 0120-giac-3.js |
| hpGet | 7796 | 1 | — | 0120-giac-3.js |
| selUnc | 7800 | 5 | — | 0120-giac-3.js |
| lineUsable | 7806 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7808 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7812 | 5 | — | 0120-giac-3.js |
| refApprox | 7818 | 12 | — | 0120-giac-3.js |
| refineRefs | 7834 | 31 | — | 0120-giac-3.js |
| askExact | 7871 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7879 | 10 | — | 0120-giac-3.js |
| knowSure | 7891 | 26 | — | 0120-giac-3.js |
| sureRefs | 7918 | 1 | — | 0120-giac-3.js |
| lineAgain | 7924 | 1 | — | 0120-giac-3.js |
| ungrouped | 7925 | 1 | — | 0120-giac-3.js |
| bigExact | 7926 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7968 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7980 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7986 | 4 | — | 0120-giac-3.js |
| insertResult | 7991 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8029 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8038 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8040 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8046 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8047 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8055 | 1 | — | 0120-giac-3.js |
| renderHistory | 8063 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8102 | 4 | — | 0120-giac-3.js |
| drawOlder | 8106 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8121 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8125 | 12 | — | 0120-giac-3.js |
| historyItem | 8138 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8201 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8227 | 16 | — | 0120-giac-3.js |
| oneItems | 8249 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8250 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8251 | 11 | — | 0120-giac-3.js |
| oneLines | 8262 | 14 | — | 0120-giac-3.js |
| edgeFade | 8278 | 6 | — | 0120-giac-3.js |
| fadeSel | 8288 | 1 | — | 0120-giac-3.js |
| fadesIn | 8289 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8302 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8311 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8337 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8388 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8389 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8397 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8431 | 92 | — | 0120-giac-3.js |
| functionOfX | 8526 | 8 | — | 0120-giac-3.js |
| outerParens | 8535 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8554 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8613 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8623 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8633 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8646 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8650 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8662 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8664 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8677 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8680 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8700 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8706 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8707 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8714 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8744 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8745 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8749 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8767 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8885 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8932 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9118 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9180 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9212 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9233 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10347 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10361 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10364 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10370 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10371 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10388 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10392 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10393 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10405 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10415 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10477 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10517 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10646 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10688 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10695 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10696 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10708 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10709 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10710 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10711 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10717 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10743 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10751 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10817 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10859 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10868 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10877 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10886 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10896 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10910 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10926 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10931 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10943 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10944 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10946 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10949 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10955 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10967 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10968 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10970 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10979 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10994 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11005 | 1 | — | 0150-a-line-of-the.js |
| withAns | 11006 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 11023 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11039 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11054 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11068 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11069 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11071 | 41 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11117 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11135 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11143 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11164 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11165 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11176 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11189 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11223 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11237 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11391 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11400 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11418 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11427 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11448 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11454 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11475 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11481 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11491 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11506 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11538 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11543 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11582 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11611 | 17 | — | 0150-a-line-of-the.js |
| panel | 11630 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11675 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11744 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11752 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11773 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11778 | 14 | — | 0160-examples.js |
| runStarter | 11792 | 6 | nextOpts | 0160-examples.js |
| useExample | 11942 | 5 | — | 0160-examples.js |
| openExamples | 11947 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11981 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12016 | 7 | — | 0170-catalogs.js |
| catName | 12060 | 1 | — | 0170-catalogs.js |
| openCatalog | 12179 | 73 | — | 0170-catalogs.js |
| catalogRow | 12252 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12286 | 11 | — | 0170-catalogs.js |
| useItem | 12297 | 5 | — | 0170-catalogs.js |
| unitText | 12339 | 5 | — | 0170-catalogs.js |
| loadSugData | 12344 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12351 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12379 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12395 | 15 | — | 0170-catalogs.js |
| unitsIn | 12412 | 14 | — | 0170-catalogs.js |
| unitNote | 12426 | 1 | — | 0170-catalogs.js |
| conversionChips | 12461 | 13 | — | 0170-catalogs.js |
| nameChips | 12476 | 40 | — | 0170-catalogs.js |
| unitCategory | 12517 | 4 | — | 0170-catalogs.js |
| showSuggest | 12521 | 11 | — | 0170-catalogs.js |
| applySuggest | 12533 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12554 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12596 | 62 | — | 0170-catalogs.js |
| argContext | 12663 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12681 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12717 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12745 | 1 | — | 0180-plot.js |
| topParts | 12747 | 12 | — | 0180-plot.js |
| topEquals | 12760 | 9 | — | 0180-plot.js |
| lineItems | 12772 | 28 | — | 0180-plot.js |
| equal2dKey | 12804 | 1 | — | 0180-plot.js |
| equal2dFor | 12805 | 9 | — | 0180-plot.js |
| plotItems | 12814 | 7 | — | 0180-plot.js |
| itemDefines | 12824 | 1 | — | 0180-plot.js |
| boxKind | 12838 | 1 | — | 0180-plot.js |
| tRange | 12840 | 1 | — | 0180-plot.js |
| sampleCurve | 12842 | 27 | — | 0180-plot.js |
| marchCells | 12871 | 48 | — | 0180-plot.js |
| gridAxis | 12919 | 1 | — | 0180-plot.js |
| computeImplicit | 12921 | 50 | — | 0180-plot.js |
| implicitWindow | 12972 | 8 | — | 0180-plot.js |
| shownExpr | 12983 | 1 | — | 0180-plot.js |
| setItems | 12984 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13024 | 1 | — | 0190-sliders.js |
| sliderLetters | 13026 | 10 | — | 0190-sliders.js |
| withSliders | 13037 | 7 | — | 0190-sliders.js |
| sliderOf | 13047 | 9 | — | 0190-sliders.js |
| sliderSet | 13056 | 5 | — | 0190-sliders.js |
| sliderValues | 13061 | 5 | — | 0190-sliders.js |
| sliderShown | 13066 | 1 | — | 0190-sliders.js |
| sliderBox | 13069 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13197 | 22 | — | 0190-sliders.js |
| sliderGif | 13221 | 39 | — | 0190-sliders.js |
| frameWithBand | 13261 | 12 | — | 0190-sliders.js |
| closedCurve | 13275 | 6 | — | 0190-sliders.js |
| selfCrossings | 13287 | 35 | — | 0190-sliders.js |
| crossesItself | 13322 | 38 | — | 0190-sliders.js |
| overlapShare | 13363 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13399 | 1 | — | 0190-sliders.js |
| curveValue | 13400 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13416 | 23 | — | 0190-sliders.js |
| computeCurves | 13439 | 12 | — | 0190-sliders.js |
| curvesBox | 13452 | 8 | — | 0190-sliders.js |
| drawCurves | 13460 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13480 | 10 | — | 0190-sliders.js |
| openPlot | 13490 | 204 | — | 0190-sliders.js |
| openPlotWith | 13702 | 30 | — | 0190-sliders.js |
| askEngine | 13737 | 4 | — | 0190-sliders.js |
| askNumber | 13746 | 4 | — | 0190-sliders.js |
| askText | 13752 | 1 | — | 0190-sliders.js |
| noAnswer | 13755 | 2 | — | 0190-sliders.js |
| withoutC | 13760 | 8 | — | 0190-sliders.js |
| applyPending | 13769 | 45 | — | 0190-sliders.js |
| compute | 13814 | 98 | — | 0190-sliders.js |
| autoView | 13912 | 50 | — | 0190-sliders.js |
| ctlRoom | 13963 | 4 | — | 0190-sliders.js |
| withoutRoom | 13968 | 5 | — | 0190-sliders.js |
| gifRoom | 13974 | 5 | — | 0190-sliders.js |
| niceStep | 13979 | 6 | — | 0190-sliders.js |
| engineNum | 13986 | 3 | — | 0190-sliders.js |
| fmt | 13990 | 7 | — | 0190-sliders.js |
| gridValues | 13999 | 8 | — | 0190-sliders.js |
| viewOk | 14008 | 4 | — | 0190-sliders.js |
| draw | 14012 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14123 | 27 | — | 0190-sliders.js |
| shortValue | 14152 | 10 | — | 0190-sliders.js |
| zoom | 14162 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14193 | 134 | — | 0190-sliders.js |
| showPoint | 14327 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14353 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14401 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14402 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14407 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14423 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14427 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14428 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14443 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14472 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14482 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14503 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14555 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14559 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14560 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14562 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14566 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14577 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14588 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14598 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14624 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14640 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14661 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14668 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14675 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14694 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14712 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14714 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14727 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14754 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14756 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14761 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14774 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14782 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14784 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14804 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14827 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14833 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14840 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14859 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14890 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14902 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14915 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14917 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14922 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14928 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14929 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14931 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14932 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14939 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14950 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14978 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15046 | 62 | — | 0230-area.js |
| syncAreaBox | 15109 | 8 | — | 0230-area.js |
| setAreaOpen | 15119 | 11 | — | 0230-area.js |
| revToggled | 15132 | 11 | — | 0230-area.js |
| revFailed | 15151 | 6 | — | 0230-area.js |
| revLit | 15157 | 1 | — | 0230-area.js |
| revTo3d | 15158 | 25 | — | 0230-area.js |
| revHint | 15185 | 13 | — | 0230-area.js |
| revReady | 15200 | 7 | — | 0230-area.js |
| buildShapes | 15211 | 27 | — | 0230-area.js |
| buildShapes2d | 15238 | 1 | — | 0230-area.js |
| drawShape2d | 15241 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15253 | 23 | — | 0230-area.js |
| areaG | 15276 | 1 | — | 0230-area.js |
| areaTyped | 15280 | 1 | — | 0230-area.js |
| areaPairChanged | 15281 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15353 | 16 | — | 0230-area.js |
| findCrossings | 15373 | 35 | — | 0230-area.js |
| crossingsOver | 15411 | 12 | — | 0230-area.js |
| niceNumber | 15425 | 14 | — | 0230-area.js |
| short | 15439 | 1 | — | 0230-area.js |
| numberPart | 15441 | 4 | — | 0230-area.js |
| splitRoots | 15446 | 8 | — | 0230-area.js |
| computeArea | 15457 | 11 | — | 0230-area.js |
| areaKey | 15469 | 4 | — | 0230-area.js |
| showAreaMode | 15473 | 7 | — | 0230-area.js |
| setAreaMode | 15480 | 11 | — | 0230-area.js |
| revealArea | 15492 | 9 | — | 0230-area.js |
| computeAreaOnly | 15502 | 75 | — | 0230-area.js |
| seriesY | 15579 | 11 | — | 0230-area.js |
| drawArea | 15590 | 88 | — | 0230-area.js |
| fmtK | 15679 | 5 | — | 0230-area.js |
| revState | 15685 | 4 | — | 0230-area.js |
| revUndoable | 15689 | 12 | — | 0230-area.js |
| revRestore | 15701 | 7 | — | 0230-area.js |
| revOpen | 15709 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15728 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15729 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15731 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15736 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15748 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15751 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15766 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15800 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15807 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15815 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15836 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15846 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15850 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15905 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15907 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16045 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16072 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16154 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16298 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16330 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16343 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16359 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16360 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16362 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16374 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16387 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16394 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16398 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16409 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16615 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16632 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16797 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16815 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16818 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16842 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16862 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16869 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16894 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16907 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16973 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17086 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17121 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17134 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17164 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17186 | 1 | — | 0260-volume.js |
| shapeTo3d | 17188 | 7 | — | 0260-volume.js |
| buildVolume3d | 17195 | 143 | — | 0260-volume.js |
| volumeAuto | 17340 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17352 | 6 | — | 0260-volume.js |
| drawSphere | 17360 | 26 | — | 0260-volume.js |
| clearVolume | 17387 | 8 | — | 0260-volume.js |
| setVolumeShade | 17397 | 15 | — | 0260-volume.js |
| solidNow | 17420 | 7 | — | 0260-volume.js |
| showSolidValues | 17427 | 17 | — | 0260-volume.js |
| solidRefresh | 17445 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17450 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17457 | 30 | — | 0260-volume.js |
| volumeSetup | 17488 | 10 | — | 0260-volume.js |
| realRegion | 17508 | 10 | — | 0260-volume.js |
| findRealRegion | 17518 | 58 | — | 0260-volume.js |
| signChanges | 17577 | 9 | — | 0260-volume.js |
| polar | 17586 | 1 | — | 0260-volume.js |
| regionExpr | 17589 | 6 | — | 0260-volume.js |
| regionNumeric | 17597 | 10 | — | 0260-volume.js |
| regionDigits | 17608 | 1 | — | 0260-volume.js |
| regionExact | 17614 | 1 | — | 0260-volume.js |
| regionIntegral | 17617 | 9 | — | 0260-volume.js |
| aboutValue | 17627 | 1 | — | 0260-volume.js |
| computeVolume | 17630 | 32 | — | 0260-volume.js |
| encOffer | 17665 | 9 | — | 0260-volume.js |
| computeSurface | 17676 | 64 | — | 0260-volume.js |
| encD | 17763 | 1 | — | 0260-volume.js |
| encGrid | 17765 | 5 | — | 0260-volume.js |
| encParts | 17771 | 22 | — | 0260-volume.js |
| encEdge | 17795 | 14 | — | 0260-volume.js |
| nearSimples | 17810 | 12 | — | 0260-volume.js |
| nearSimple | 17822 | 1 | — | 0260-volume.js |
| shiftSq | 17824 | 1 | — | 0260-volume.js |
| encValues | 17826 | 1 | — | 0260-volume.js |
| encRound | 17828 | 39 | — | 0260-volume.js |
| encRect | 17869 | 33 | — | 0260-volume.js |
| encSum | 17904 | 28 | — | 0260-volume.js |
| encNumeric | 17934 | 6 | — | 0260-volume.js |
| encText | 17941 | 12 | — | 0260-volume.js |
| encExpr | 17955 | 13 | — | 0260-volume.js |
| encIntegral | 17970 | 20 | — | 0260-volume.js |
| encRegion | 17993 | 34 | — | 0260-volume.js |
| computeEnclosed | 18028 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18118 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18119 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18132 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18144 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18165 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18167 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18267 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18340 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18357 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18357 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18359 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18366 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18381 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18389 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18395 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18429 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18439 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18451 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18535 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18541 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18550 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18623 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18625 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18634 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18659 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18690 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18756 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18776 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18789 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18800 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18801 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18807 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18857 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18858 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18864 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18888 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18897 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18928 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18935 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18938 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18945 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18963 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18967 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18991 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18998 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19003 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19004 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19188 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19201 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19251 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19259 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19275 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19309 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19327 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19328 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19335 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19341 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19353 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19358 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19373 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19392 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19413 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19463 | 10 | — | 0290-3d-plot-1.js |
| labText | 19474 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19477 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19478 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19489 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19504 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19509 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19528 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19543 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19572 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19574 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19576 | 1 | — | 0290-3d-plot-1.js |
| digits | 19578 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19588 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19592 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19599 | 29 | — | 0290-3d-plot-1.js |
| digText | 19629 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19638 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19640 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19642 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19646 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19658 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19738 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19747 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19763 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19770 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19943 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19970 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19999 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20020 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20032 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20045 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20058 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20116 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20119 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20148 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20226 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20257 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20298 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20343 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20350 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20356 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20365 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20370 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20376 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20377 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20378 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20382 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20383 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20384 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20392 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20444 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20468 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20525 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20555 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20586 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20610 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20617 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20672 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20679 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20890 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20909 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20952 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20955 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20956 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20958 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20962 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20968 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21083 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21132 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21152 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21287 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21300 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21357 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21478 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21643 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21686 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21886 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21907 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21909 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21920 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21939 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21970 | 1 | — | 0310-3d-plot-3.js |
| pp | 21972 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21975 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21982 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21992 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21999 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22037 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22077 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22085 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22092 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22122 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22124 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22131 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22148 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22162 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22237 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22352 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22422 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22451 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22504 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22529 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22588 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22600 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22852 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22856 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23639 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23652 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23673 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23704 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23924 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23925 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23927 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23936 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23937 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23939 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23942 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23943 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23949 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23960 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23961 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23974 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24007 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24021 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24041 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24064 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24088 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24109 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24124 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24144 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24170 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24180 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24204 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24217 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24243 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24780 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24786 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24788 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24807 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24865 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24869 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24875 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24883 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24895 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25099 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25102 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25105 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25106 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25107 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25133 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25140 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25152 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25161 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25181 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25204 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25210 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25214 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25233 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25271 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25315 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25349 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25351 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25352 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25358 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25360 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25372 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25385 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25397 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25408 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25427 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25440 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25462 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25469 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25481 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25486 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25531 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25559 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25574 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25611 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25679 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25899 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25924 | 14 | — | 0380-user-definitions.js |
| noteNames | 25939 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25955 | 27 | — | 0380-user-definitions.js |
| renameDef | 25986 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25995 | 1 | — | 0380-user-definitions.js |
| openDefs | 25996 | 147 | — | 0380-user-definitions.js |
| updateVarsBtn | 26144 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26152 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26171 | 9 | — | 0390-exchange-rates.js |
| openRates | 26180 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26214 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26224 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26225 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26234 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26245 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26255 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26299 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26320 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26332 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26345 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26358 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26359 | 28 | — | 0400-history-search-selection.js |
| selKey | 26392 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26393 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26417 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26442 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26450 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26479 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26487 | 12 | — | 0400-history-search-selection.js |
| selMore | 26499 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26572 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26577 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26589 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26590 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26606 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26615 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26640 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26665 | 12 | — | 0410-memory-keys.js |
| showMemory | 26677 | 6 | — | 0410-memory-keys.js |
| memOp | 26689 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26706 | 3 | — | 0410-memory-keys.js |
| memAdd | 26709 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26760 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26777 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26787 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26793 | 5 | — | 0420-what-is-new.js |
| closeNews | 26800 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26801 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26846 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26869 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26870 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26873 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26884 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26886 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26915 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26925 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26930 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26939 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26989 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26991 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27007 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27016 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27025 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27043 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27065 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27083 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27092 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27109 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27112 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27118 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27127 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27137 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27148 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27172 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27193 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27194 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27208 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27214 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27220 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27235 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27339 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27346 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27374 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27380 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27389 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27396 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27405 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27410 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27415 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27416 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27417 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27426 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27431 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27442 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27449 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27473 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27476 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27493 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27524 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27531 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27534 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27537 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27541 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27552 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27571 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27790 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27808 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27810 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27818 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27821 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27830 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27837 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27844 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27872 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27873 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27877 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27889 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27903 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27965 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27998 | 83 | — | 0440-everyday-calculations.js |
| splitExact | 28089 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28102 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28135 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28198 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28200 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28236 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28243 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28245 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28246 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28248 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28248 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28249 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28251 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28253 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28254 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28257 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28261 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28261 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28263 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28264 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28265 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28267 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28269 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28282 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28288 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28291 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28292 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28296 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28357 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28367 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28377 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28480 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28555 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28605 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28678 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28718 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28723 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28729 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28787 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28794 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28796 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28816 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28817 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28818 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28820 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28823 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28824 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28870 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28885 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28889 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28895 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28901 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28947 | 1 | — | 0450-conversion.js |
| fuelFrom | 28948 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28951 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28970 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28972 | 5 | — | 0460-statistics-1.js |
| statNum | 28978 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28993 | 5 | — | 0460-statistics-1.js |
| statVal | 29002 | 4 | — | 0460-statistics-1.js |
| statPlain | 29014 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29025 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29037 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29049 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29062 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29069 | 4 | — | 0460-statistics-1.js |
| statMedian | 29079 | 1 | — | 0460-statistics-1.js |
| statSum | 29083 | 5 | — | 0460-statistics-1.js |
| statOne | 29089 | 17 | — | 0460-statistics-1.js |
| allSame | 29109 | 1 | — | 0460-statistics-1.js |
| statLine | 29112 | 17 | — | 0460-statistics-1.js |
| statR2 | 29131 | 10 | — | 0460-statistics-1.js |
| statModels | 29142 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29261 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29271 | 14 | — | 0460-statistics-1.js |
| slipKey | 29313 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29315 | 155 | — | 0460-statistics-1.js |
| importDecode | 29485 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29502 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29523 | 7 | — | 0460-statistics-1.js |
| importParse | 29531 | 33 | — | 0460-statistics-1.js |
| importFailText | 29564 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29575 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29590 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29665 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29689 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29695 | 2 | — | 0460-statistics-1.js |
| noteWord | 29699 | 1 | — | 0460-statistics-1.js |
| noteUses | 29701 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29715 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30391 | 9 | — | 0460-statistics-1.js |
| DISTS | 30401 | 7 | — | 0460-statistics-1.js |
| distCheck | 30410 | 7 | — | 0460-statistics-1.js |
| distPdf | 30418 | 14 | — | 0460-statistics-1.js |
| distMoments | 30453 | 7 | — | 0470-statistics-2.js |
| distRange | 30460 | 8 | — | 0470-statistics-2.js |
| distExpr | 30474 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30491 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30534 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30562 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30578 | 8 | — | 0470-statistics-2.js |
| tickNum | 30586 | 1 | — | 0470-statistics-2.js |
| binStep | 30590 | 10 | — | 0470-statistics-2.js |
| statPoly | 30601 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30622 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30624 | 1 | — | 0470-statistics-2.js |
| statsNow | 30630 | 1 | — | 0470-statistics-2.js |
| statsWith | 30637 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30649 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30672 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30686 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31424 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31811 | 1 | — | 0480-tools-1.js |
| toolMatches | 31812 | 6 | — | 0480-tools-1.js |
| toolTexts | 31823 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31836 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31845 | 4 | — | 0480-tools-1.js |
| toolMoment | 31854 | 1 | — | 0480-tools-1.js |
| toolCopy | 31855 | 1 | — | 0480-tools-1.js |
| toolKeep | 31856 | 1 | — | 0480-tools-1.js |
| toolMemo | 31858 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31859 | 1 | — | 0480-tools-1.js |
| itApi | 31860 | 8 | — | 0480-tools-1.js |
| loadCAD | 31869 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31875 | 4 | — | 0480-tools-1.js |
| cadApi | 31879 | 12 | — | 0480-tools-1.js |
| openCAD | 31891 | 4 | — | 0480-tools-1.js |
| pickCad | 31897 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31922 | 8 | — | 0480-tools-1.js |
| cadArrived | 31930 | 26 | — | 0480-tools-1.js |
| loadAR | 31957 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31960 | 4 | — | 0480-tools-1.js |
| arApi | 31966 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31973 | 3 | — | 0480-tools-1.js |
| loadTech | 31979 | 4 | — | 0480-tools-1.js |
| jsonOf | 31983 | 1 | — | 0480-tools-1.js |
| techApi | 31984 | 23 | — | 0480-tools-1.js |
| openTech | 32007 | 3 | — | 0480-tools-1.js |
| addToolLine | 32012 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32026 | 1 | — | 0480-tools-1.js |
| itKindOf | 32031 | 15 | — | 0480-tools-1.js |
| itWork | 32046 | 4 | — | 0480-tools-1.js |
| itPreview | 32051 | 8 | — | 0480-tools-1.js |
| itCommit | 32060 | 8 | — | 0480-tools-1.js |
| updateItBand | 32071 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32087 | 3 | — | 0480-tools-1.js |
| useTool | 32090 | 11 | — | 0480-tools-1.js |
| toolRow | 32101 | 5 | — | 0480-tools-1.js |
| openTools | 32106 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32172 | 2 | — | 0480-tools-1.js |
| PV | 32175 | 23 | — | 0480-tools-1.js |
| PHYS | 32200 | 144 | — | 0480-tools-1.js |
| sigDigits | 32345 | 8 | — | 0480-tools-1.js |
| sigRound | 32355 | 13 | — | 0480-tools-1.js |
| unitShow | 32369 | 1 | — | 0480-tools-1.js |
| supNum | 32370 | 1 | — | 0480-tools-1.js |
| unitDim | 32373 | 8 | — | 0480-tools-1.js |
| physValue | 32383 | 14 | — | 0480-tools-1.js |
| physParse | 32398 | 6 | — | 0480-tools-1.js |
| physSolve | 32405 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32446 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32647 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32648 | 1 | — | 0480-tools-1.js |
| prRng | 32651 | 5 | — | 0480-tools-1.js |
| prGcd | 32656 | 1 | — | 0480-tools-1.js |
| prQ | 32657 | 1 | — | 0480-tools-1.js |
| prQtext | 32658 | 1 | — | 0480-tools-1.js |
| prPoly | 32661 | 9 | — | 0480-tools-1.js |
| prMake | 32671 | 75 | — | 0480-tools-1.js |
| prSteps | 32747 | 1 | — | 0480-tools-1.js |
| prAsk | 32748 | 6 | — | 0480-tools-1.js |
| prAnswer | 32755 | 8 | — | 0480-tools-1.js |
| prParts | 32764 | 7 | — | 0480-tools-1.js |
| prJudge | 32772 | 23 | — | 0480-tools-1.js |
| prHint | 32796 | 11 | — | 0480-tools-1.js |
| prRedo | 32807 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32808 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32809 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32813 | 2 | — | 0480-tools-1.js |
| prIsIT | 32815 | 1 | — | 0480-tools-1.js |
| prSub | 32816 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32817 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32818 | 76 | — | 0480-tools-1.js |
| prAskIT | 32894 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32920 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32932 | 18 | — | 0480-tools-1.js |
| prHintIT | 32951 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32979 | 32 | — | 0480-tools-1.js |
| itGoName | 33127 | 6 | — | 0490-tools-2.js |
| itGo | 33133 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33138 | 23 | — | 0490-tools-2.js |
| openITIndex | 33161 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33175 | 13 | — | 0490-tools-2.js |
| prPrint | 33188 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33198 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33308 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33392 | 1 | — | 0490-tools-2.js |
| cardOf | 33401 | 1 | — | 0490-tools-2.js |
| levelName | 33402 | 1 | — | 0490-tools-2.js |
| openLearn | 33403 | 30 | — | 0490-tools-2.js |
| cardGraph | 33434 | 34 | — | 0490-tools-2.js |
| cardExample | 33472 | 18 | — | 0490-tools-2.js |
| cardSection | 33490 | 1 | — | 0490-tools-2.js |
| symLearned | 33507 | 1 | — | 0490-tools-2.js |
| symDictInto | 33508 | 26 | — | 0490-tools-2.js |
| symExample | 33538 | 7 | — | 0490-tools-2.js |
| symSlider | 33546 | 25 | — | 0490-tools-2.js |
| openSymCard | 33572 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33599 | 33 | — | 0490-tools-2.js |
| openCard | 33633 | 34 | — | 0490-tools-2.js |
| autoArgs | 33668 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33678 | 27 | — | 0490-tools-2.js |
| keyWhere | 33709 | 8 | — | 0490-tools-2.js |
| howShown | 33717 | 1 | — | 0490-tools-2.js |
| howGo | 33718 | 1 | — | 0490-tools-2.js |
| howRow | 33719 | 9 | — | 0490-tools-2.js |
| cardForLine | 33729 | 24 | — | 0490-tools-2.js |
| cardKeys | 33754 | 1 | — | 0490-tools-2.js |
| cardHow | 33759 | 7 | — | 0490-tools-2.js |
| lsE | 33767 | 1 | — | 0490-tools-2.js |
| lsS | 33768 | 1 | — | 0490-tools-2.js |
| lessonFill | 33779 | 10 | — | 0490-tools-2.js |
| prHow | 33790 | 1 | — | 0490-tools-2.js |
| unitSheet | 33793 | 10 | — | 0490-tools-2.js |
| newestLine | 33806 | 1 | — | 0490-tools-2.js |
| openToolId | 33807 | 1 | — | 0490-tools-2.js |
| open3dTry | 33808 | 7 | — | 0490-tools-2.js |
| needLine | 33815 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33816 | 36 | — | 0490-tools-2.js |
| openAppCard | 33852 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33871 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33876 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33884 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33896 | 8 | — | 0500-lists.js |
| openLists | 33904 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33914 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33981 | 2 | — | 0510-result-actions.js |
| copyActs | 33983 | 1 | — | 0510-result-actions.js |
| valueSheet | 33984 | 6 | — | 0510-result-actions.js |
| resultSheet | 33998 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34011 | 7 | — | 0510-result-actions.js |
| keepResult | 34025 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34198 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34403 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34440 | 11 | — | 0520-settings.js |
| fitBar | 34457 | 8 | — | 0520-settings.js |
| fitEntry | 34475 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34491 | 10 | — | 0520-settings.js |
| precisionSheet | 34502 | 14 | — | 0520-settings.js |
| cycle | 34516 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34542 | 5 | — | 0530-about.js |
| shareApp | 34548 | 6 | — | 0530-about.js |
| sendFeedback | 34556 | 9 | — | 0530-about.js |
| openAbout | 34565 | 51 | — | 0530-about.js |
| loadLicenses | 34617 | 10 | — | 0530-about.js |
| openLicenses | 34627 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34657 | 1 | — | 0540-pro.js |
| proPrompt | 34663 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34700 | 5 | — | 0540-pro.js |
| openTerms | 34708 | 1 | — | 0540-pro.js |
| cautionLine | 34714 | 4 | — | 0540-pro.js |
| joinSentences | 34719 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34724 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34736 | 1 | — | 0540-pro.js |
| PRO_LINE | 34738 | 24 | — | 0540-pro.js |
| PRO_INFO | 34763 | 32 | — | 0540-pro.js |
| proFeatures | 34799 | 7 | — | 0540-pro.js |
| proIco | 34829 | 6 | — | 0540-pro.js |
| freeFeatures | 34836 | 6 | — | 0540-pro.js |
| openPro | 34842 | 7 | — | 0540-pro.js |
| proStrip | 34853 | 18 | — | 0540-pro.js |
| fillPro | 34871 | 78 | — | 0540-pro.js |
| buyPro | 34949 | 4 | — | 0540-pro.js |
| restorePro | 34953 | 5 | — | 0540-pro.js |
| proChanged | 34959 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34975 | 30 | — | 0550-export.js |
| plainNumber | 35010 | 4 | — | 0550-export.js |
| clearHistImport | 35022 | 4 | histImport | 0550-export.js |
| importHistory | 35026 | 6 | histImport | 0550-export.js |
| csvContext | 35047 | 6 | — | 0550-export.js |
| readContext | 35053 | 13 | — | 0550-export.js |
| mapSnapshot | 35066 | 1 | — | 0550-export.js |
| fitFormOk | 35071 | 1 | — | 0550-export.js |
| histArith | 35077 | 28 | — | 0550-export.js |
| histValueOk | 35105 | 1 | — | 0550-export.js |
| histDec | 35113 | 1 | — | 0550-export.js |
| histKindCell | 35121 | 1 | — | 0550-export.js |
| histValueCell | 35128 | 1 | — | 0550-export.js |
| histSolFits | 35131 | 9 | — | 0550-export.js |
| histValueFits | 35143 | 21 | — | 0550-export.js |
| histToolFromFile | 35168 | 15 | — | 0550-export.js |
| histKeyExpr | 35184 | 1 | — | 0550-export.js |
| histFromComma | 35186 | 7 | — | 0550-export.js |
| histFromFile | 35197 | 6 | — | 0550-export.js |
| histExprFromFile | 35206 | 4 | — | 0550-export.js |
| histMinute | 35212 | 1 | — | 0550-export.js |
| histFileSame | 35225 | 23 | — | 0550-export.js |
| histAnswerKey | 35251 | 6 | — | 0550-export.js |
| histSameLine | 35260 | 2 | — | 0550-export.js |
| renumberRead | 35266 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35281 | 6 | — | 0550-export.js |
| parseHistoryFile | 35288 | 91 | — | 0550-export.js |
| histCsvKey | 35404 | 1 | — | 0550-export.js |
| readHistoryFile | 35413 | 85 | histPinned | 0550-export.js |
| historyFileText | 35502 | 1 | — | 0550-export.js |
| exportHistory | 35505 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35536 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35541 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35549 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35559 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35565 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35574 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35592 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35622 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35645 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35652 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35687 | 7 | — | 0570-back-pause.js |
| resetKeys | 35698 | 5 | — | 0570-back-pause.js |
| resetSheet | 35703 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35728 | 12 | — | 0570-back-pause.js |
| undoReady | 35742 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35746 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35748 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35751 | 7 | — | 0570-back-pause.js |
| resetAll | 35758 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35788 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35797 | 23 | — | 0570-back-pause.js |
| defsOf | 35820 | 1 | — | 0570-back-pause.js |
| namesGone | 35822 | 10 | — | 0570-back-pause.js |
| putBackLater | 35835 | 7 | — | 0570-back-pause.js |
| lostSheet | 35844 | 10 | — | 0570-back-pause.js |
| resetUndo | 35854 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35915 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35924 | 4 | — | 0570-back-pause.js |
| plainObj | 35928 | 1 | — | 0570-back-pause.js |
| keptInner | 35930 | 1 | — | 0570-back-pause.js |
| nameOk | 35932 | 1 | — | 0570-back-pause.js |
| textOk | 35933 | 1 | — | 0570-back-pause.js |
| defVarOk | 35934 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35935 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35938 | 2 | — | 0570-back-pause.js |
| backupValue | 35941 | 57 | — | 0570-back-pause.js |
| backupCheck | 36001 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36050 | 4 | — | 0570-back-pause.js |
| utf8Size | 36075 | 10 | — | 0570-back-pause.js |
| megabytes | 36085 | 1 | — | 0570-back-pause.js |
| groupedInt | 36086 | 1 | — | 0570-back-pause.js |
| backupOver | 36088 | 35 | — | 0570-back-pause.js |
| backupData | 36124 | 24 | — | 0570-back-pause.js |
| backupExport | 36148 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36185 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36199 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36217 | 13 | — | 0570-back-pause.js |
| backupArrived | 36231 | 7 | — | 0570-back-pause.js |
| backupSheet | 36239 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36269 | 1 | — | 0570-back-pause.js |
| defineEach | 36271 | 12 | — | 0570-back-pause.js |
| backupApply | 36283 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36334 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36335 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36368 | 3 | — | 0580-boot.js |
| activeSkin | 36371 | 1 | — | 0580-boot.js |
| skinFace | 36373 | 6 | — | 0580-boot.js |
| openSettingAt | 36380 | 8 | — | 0580-boot.js |
| openThemes | 36389 | 5 | — | 0580-boot.js |
| closeSkinTip | 36399 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36400 | 21 | skinTip | 0580-boot.js |
| tellBars | 36424 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36434 | 7 | — | 0580-boot.js |
| addKeyHint | 36442 | 4 | — | 0580-boot.js |
| syncKeyHints | 36446 | 6 | — | 0580-boot.js |
| fitKeyHints | 36454 | 13 | — | 0580-boot.js |
| applyTheme | 36468 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36499 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36523 | 20 | — | 0580-boot.js |
| chooseLanguage | 36546 | 5 | — | 0580-boot.js |
| langAutoLabel | 36552 | 5 | — | 0580-boot.js |
| langAutoNote | 36557 | 1 | — | 0580-boot.js |
| setLanguage | 36558 | 25 | — | 0580-boot.js |
| boot | 36607 | 28 | — | 0580-boot.js |
| startupMark | 36640 | 8 | — | 0580-boot.js |
| startEngine | 36648 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
