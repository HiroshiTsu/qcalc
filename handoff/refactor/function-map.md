# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,699、ページの関数の一番上の関数 1,606、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22852 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30680 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29709 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24239 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5144 | 253 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22596 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25675 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27565 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSettings | 34192 | 205 | settings | 0520-settings.js |
| openPlot | 13488 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16406 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24891 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21682 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32438 | 193 | tools | 0480-tools-1.js |
| openWhole | 8919 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19000 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31418 | 179 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20675 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19766 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16629 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21474 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29309 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11233 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25991 | 147 | user definitions | 0380-user-definitions.js |
| PHYS | 32192 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17192 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16151 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15904 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14190 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21148 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11395 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1685 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2676 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27799 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1559 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10655 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1692 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2182 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2417 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26165 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8049 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2641 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26293 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29582 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1689 | 46 | 2 | keepLine, releaseKept |
| histSel | 1667 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1694 | 7 | 2 | liveCell, liveCellOff |
| page | 1976 | 7 | 2 | setPage, settingsChanged |
| sugData | 12311 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36327 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1667 | 4 | 2 | closeNews, showNews |
| memory | 1669 | 4 | 2 | memAdd, memOp |
| fromBand | 1695 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 537 | 3 | 2 | ansAgain, ansBack |
| committing | 5121 | 3 | 2 | commit, commitWork |
| stopping | 5121 | 3 | 2 | commit, commitWork |
| skinTip | 36392 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1667 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1694 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1765 | 2 | 2 | autoFold, foldKeys |
| refitT | 755 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 836 | 1 | 2 | openSettings, saveSettings |
| livePending | 1693 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5121 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11768 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12311 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35013 | 1 | 2 | clearHistImport, importHistory |
| S | 804 | 81 | 1 | openSettings |
| NF | 875 | 45 | 1 | applyNumFmt |
| commaMode | 875 | 35 | 1 | applyNumFmt |
| engineReady | 3236 | 11 | 1 | startEngine |
| ansNos | 1576 | 8 | 1 | setAnsNos |
| PRO | 1126 | 6 | 1 | proChanged |
| keysFolded | 2226 | 6 | 1 | foldKeys |
| dualKeys | 2182 | 5 | 1 | applyDualKeys |
| histTouching | 1708 | 4 | 1 | histTouchEnd |
| rpnKeys | 2135 | 4 | 1 | buildKeypad |
| digitsSeen | 27009 | 4 | 1 | digitsMark |
| histReveal | 1698 | 3 | 1 | revealHistLine |
| pinch | 1825 | 3 | 1 | bindPinch |
| engineName | 34526 | 3 | 1 | startEngine |
| toastTimer | 347 | 2 | 1 | toast |
| ansFromPage | 547 | 2 | 1 | setAnsFromPage |
| liveRes | 1693 | 2 | 1 | showPreview |
| progEl | 2354 | 2 | 1 | progBand |
| previewTimer | 3236 | 2 | 1 | exprChanged |
| busyTimer | 5121 | 2 | 1 | commitWork |
| flashTimer | 5418 | 2 | 1 | flashRecorded |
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
| plainerForms | 1420 | 16 | — | 0060-pro.js |
| engineOpts | 1436 | 7 | — | 0060-pro.js |
| timeLimit | 1466 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1484 | 14 | — | 0070-history.js |
| histLineCheck | 1524 | 16 | — | 0070-history.js |
| validAnsNo | 1540 | 1 | — | 0070-history.js |
| histNoOf | 1558 | 1 | — | 0070-history.js |
| numberLines | 1561 | 6 | histNo | 0070-history.js |
| ansSkip | 1575 | 1 | — | 0070-history.js |
| setAnsNos | 1584 | 4 | ansNos | 0070-history.js |
| ansOf | 1590 | 13 | — | 0070-history.js |
| ansFollowHistory | 1605 | 12 | — | 0070-history.js |
| ansNowIndex | 1618 | 6 | — | 0070-history.js |
| toAsk | 1639 | 1 | — | 0070-history.js |
| askUses | 1640 | 16 | — | 0070-history.js |
| saveHistoryNow | 1657 | 1 | — | 0070-history.js |
| trimHistory | 1660 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1719 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1725 | 1 | — | 0080-elements-1.js |
| histUser | 1726 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1727 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1753 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1768 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1779 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1801 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1807 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1826 | 1 | — | 0080-elements-1.js |
| pinchApply | 1829 | 9 | — | 0080-elements-1.js |
| freezeLong | 1842 | 9 | — | 0080-elements-1.js |
| thawLong | 1851 | 1 | — | 0080-elements-1.js |
| bindPinch | 1852 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1962 | 1 | — | 0080-elements-1.js |
| makeKey | 2001 | 44 | — | 0080-elements-1.js |
| bindPress | 2048 | 26 | — | 0080-elements-1.js |
| openVarPop | 2077 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2091 | 1 | — | 0080-elements-1.js |
| symPage | 2095 | 23 | — | 0080-elements-1.js |
| symFields | 2119 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2136 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2184 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2207 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2208 | 12 | — | 0080-elements-1.js |
| foldKeys | 2227 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2243 | 35 | — | 0080-elements-1.js |
| setPage | 2278 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2291 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2304 | 9 | — | 0080-elements-1.js |
| progOn | 2324 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2325 | 4 | — | 0080-elements-1.js |
| progType | 2330 | 7 | — | 0080-elements-1.js |
| progInt | 2338 | 5 | — | 0080-elements-1.js |
| progParts | 2343 | 11 | — | 0080-elements-1.js |
| progBand | 2355 | 10 | progEl | 0080-elements-1.js |
| progSave | 2365 | 1 | — | 0080-elements-1.js |
| rpnClean | 2381 | 9 | — | 0080-elements-1.js |
| rpnItem | 2391 | 8 | — | 0080-elements-1.js |
| rpnLine | 2400 | 1 | — | 0080-elements-1.js |
| rpnFill | 2402 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2409 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2416 | 1 | — | 0080-elements-1.js |
| rpnSave | 2418 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2419 | 1 | — | 0080-elements-1.js |
| rpnKey | 2423 | 7 | — | 0080-elements-1.js |
| rpnArg | 2433 | 14 | — | 0080-elements-1.js |
| rpnWork | 2450 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2460 | 1 | — | 0080-elements-1.js |
| rpnTake | 2461 | 15 | — | 0080-elements-1.js |
| rpnOp | 2476 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2501 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2512 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2523 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2529 | 7 | — | 0080-elements-1.js |
| rpnShown | 2540 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2553 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2584 | 6 | — | 0080-elements-1.js |
| progRefresh | 2591 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2596 | 37 | — | 0080-elements-1.js |
| offerUndo | 2642 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2647 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2665 | 8 | — | 0080-elements-1.js |
| tgt | 2677 | 1 | — | 0080-elements-1.js |
| targetChanged | 2678 | 1 | — | 0080-elements-1.js |
| boxSelected | 2680 | 1 | — | 0080-elements-1.js |
| insert | 2681 | 32 | — | 0080-elements-1.js |
| naturalKey | 2718 | 17 | — | 0080-elements-1.js |
| naturalMove | 2737 | 11 | — | 0080-elements-1.js |
| mlOn | 2755 | 1 | — | 0080-elements-1.js |
| mlSetup | 2766 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2795 | 1 | — | 0080-elements-1.js |
| mlFromField | 2798 | 12 | — | 0080-elements-1.js |
| mlChanged | 2811 | 12 | — | 0080-elements-1.js |
| mlWords | 2824 | 5 | — | 0080-elements-1.js |
| mlTeX | 2834 | 15 | — | 0080-elements-1.js |
| mlInsert | 2850 | 11 | — | 0080-elements-1.js |
| mlAction | 2862 | 9 | — | 0080-elements-1.js |
| action | 2871 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2961 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3079 | 14 | — | 0080-elements-1.js |
| autosize | 3093 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3115 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3122 | 15 | — | 0080-elements-1.js |
| revealX | 3137 | 15 | — | 0080-elements-1.js |
| focusExpr | 3152 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3170 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3203 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3219 | 7 | — | 0090-elements-2.js |
| normalizeField | 3226 | 7 | — | 0090-elements-2.js |
| noteField | 3243 | 9 | — | 0090-elements-2.js |
| stepField | 3252 | 13 | — | 0090-elements-2.js |
| syncTyping | 3267 | 1 | — | 0090-elements-2.js |
| exprChanged | 3268 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3289 | 1 | — | 0090-elements-2.js |
| asRead | 3290 | 1 | — | 0090-elements-2.js |
| treeProblem | 3292 | 16 | — | 0090-elements-2.js |
| isOpen | 3309 | 1 | — | 0090-elements-2.js |
| updateMathView | 3313 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3343 | 8 | — | 0090-elements-2.js |
| mathMarks | 3354 | 9 | — | 0090-elements-2.js |
| naturalSource | 3366 | 8 | — | 0090-elements-2.js |
| revealAt | 3374 | 10 | — | 0090-elements-2.js |
| revealIn | 3385 | 5 | — | 0090-elements-2.js |
| inputNotes | 3422 | 74 | — | 0090-elements-2.js |
| withNotes | 3498 | 10 | — | 0090-elements-2.js |
| previewFor | 3510 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3537 | 9 | — | 0090-elements-2.js |
| previewRefs | 3549 | 9 | — | 0090-elements-2.js |
| runPreview | 3558 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3595 | 16 | — | 0090-elements-2.js |
| shownText | 3612 | 6 | — | 0090-elements-2.js |
| displayResult | 3618 | 6 | — | 0090-elements-2.js |
| copyResultText | 3626 | 5 | — | 0090-elements-2.js |
| latexOf | 3634 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3668 | 20 | — | 0090-elements-2.js |
| ungroupText | 3690 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3696 | 4 | — | 0090-elements-2.js |
| resultText | 3700 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3711 | 40 | — | 0090-elements-2.js |
| supText | 3764 | 1 | — | 0090-elements-2.js |
| topApprox | 3766 | 13 | — | 0090-elements-2.js |
| resultLines | 3780 | 7 | — | 0090-elements-2.js |
| hasUnits | 3788 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3794 | 7 | — | 0090-elements-2.js |
| numberNodes | 3804 | 41 | — | 0090-elements-2.js |
| plainInto | 3846 | 14 | — | 0090-elements-2.js |
| groupText | 3866 | 14 | — | 0090-elements-2.js |
| mathWords | 3884 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3948 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3979 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4016 | 7 | — | 0090-elements-2.js |
| showResult | 4023 | 20 | — | 0090-elements-2.js |
| showReply | 4043 | 1 | — | 0090-elements-2.js |
| fitLines | 4046 | 27 | — | 0090-elements-2.js |
| isMathWord | 4076 | 1 | — | 0090-elements-2.js |
| mathResult | 4079 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4220 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4221 | 6 | — | 0090-elements-2.js |
| localMessage | 4227 | 13 | — | 0090-elements-2.js |
| sayable | 4248 | 1 | — | 0090-elements-2.js |
| POLE | 4249 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4250 | 1 | — | 0090-elements-2.js |
| typedCall | 4252 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4256 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4267 | 1 | — | 0100-giac-1.js |
| casKind | 4271 | 4 | — | 0100-giac-1.js |
| casUnsolved | 4276 | 7 | — | 0100-giac-1.js |
| typedDecimal | 4286 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4287 | 5 | — | 0100-giac-1.js |
| casAntiOdd | 4296 | 7 | — | 0100-giac-1.js |
| casHint | 4304 | 13 | — | 0100-giac-1.js |
| casLoad | 4320 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4324 | 9 | — | 0100-giac-1.js |
| casFailText | 4335 | 1 | — | 0100-giac-1.js |
| casPlain | 4342 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4343 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4348 | 6 | — | 0100-giac-1.js |
| casSame | 4356 | 5 | — | 0100-giac-1.js |
| casNum | 4377 | 6 | — | 0100-giac-1.js |
| casClose | 4385 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4390 | 1 | — | 0100-giac-1.js |
| listOf | 4391 | 1 | — | 0100-giac-1.js |
| casCheck | 4392 | 106 | — | 0100-giac-1.js |
| casBoolNum | 4499 | 5 | — | 0100-giac-1.js |
| casDefinite | 4509 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4561 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4591 | 21 | — | 0100-giac-1.js |
| topSplit | 4613 | 9 | — | 0100-giac-1.js |
| casAngled | 4627 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4633 | 12 | — | 0100-giac-1.js |
| casSigned | 4648 | 9 | — | 0100-giac-1.js |
| casTry | 4657 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4792 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4813 | 57 | — | 0100-giac-1.js |
| topArgs | 4871 | 10 | — | 0100-giac-1.js |
| orderNote | 4885 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4888 | 1 | — | 0100-giac-1.js |
| engineForm | 4889 | 1 | — | 0100-giac-1.js |
| exactAgain | 4900 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4911 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4948 | 15 | — | 0100-giac-1.js |
| quantityName | 4963 | 1 | — | 0100-giac-1.js |
| dimText | 4965 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4977 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4982 | 25 | — | 0100-giac-1.js |
| showPreview | 5015 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5027 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5028 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5029 | 36 | — | 0100-giac-1.js |
| inchHint | 5068 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5079 | 1 | — | 0100-giac-1.js |
| symbolNote | 5082 | 20 | — | 0100-giac-1.js |
| inchNote | 5102 | 11 | — | 0100-giac-1.js |
| cutMessage | 5114 | 6 | — | 0100-giac-1.js |
| commit | 5132 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5144 | 253 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5412 | 1 | — | 0100-giac-1.js |
| keptStale | 5413 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5415 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5419 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5426 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5470 | 19 | — | 0100-giac-1.js |
| releaseKept | 5491 | 31 | kept | 0100-giac-1.js |
| keptCut | 5528 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5576 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5600 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5610 | 16 | — | 0100-giac-1.js |
| definitionMade | 5626 | 30 | — | 0100-giac-1.js |
| setInput | 5656 | 9 | — | 0100-giac-1.js |
| hasAns | 5671 | 1 | — | 0110-giac-2.js |
| ansResolved | 5672 | 13 | — | 0110-giac-2.js |
| ansAgain | 5690 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5714 | 7 | — | 0110-giac-2.js |
| announce | 5746 | 7 | — | 0110-giac-2.js |
| formBoxes | 5779 | 1 | — | 0110-giac-2.js |
| cfRow | 5781 | 1 | — | 0110-giac-2.js |
| cfCol | 5782 | 1 | — | 0110-giac-2.js |
| cfOp | 5783 | 1 | — | 0110-giac-2.js |
| cfBig | 5784 | 1 | — | 0110-giac-2.js |
| cfT | 5785 | 1 | — | 0110-giac-2.js |
| cfLbl | 5786 | 1 | — | 0110-giac-2.js |
| textWidth | 5886 | 1 | — | 0110-giac-2.js |
| cfTeX | 5888 | 1 | — | 0110-giac-2.js |
| renderTeX | 5889 | 4 | — | 0110-giac-2.js |
| scanBox | 5897 | 11 | — | 0110-giac-2.js |
| boxText | 5909 | 5 | — | 0110-giac-2.js |
| isName | 5914 | 1 | — | 0110-giac-2.js |
| asUnknown | 5917 | 5 | — | 0110-giac-2.js |
| formUnknown | 5925 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5927 | 9 | — | 0110-giac-2.js |
| formVar | 5937 | 5 | — | 0110-giac-2.js |
| formValue | 5942 | 10 | — | 0110-giac-2.js |
| eqNames | 5953 | 4 | — | 0110-giac-2.js |
| countEq | 5957 | 1 | — | 0110-giac-2.js |
| formProblems | 5959 | 36 | — | 0110-giac-2.js |
| formMissing | 5996 | 9 | — | 0110-giac-2.js |
| openForm | 6006 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6129 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6191 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6215 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6265 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6269 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6304 | 7 | — | 0110-giac-2.js |
| showCellPos | 6311 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6316 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6344 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6354 | 1 | — | 0110-giac-2.js |
| buildEquations | 6355 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6389 | 2 | — | 0110-giac-2.js |
| removeEquation | 6391 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6402 | 6 | — | 0110-giac-2.js |
| eqSide | 6409 | 5 | — | 0110-giac-2.js |
| solveExpr | 6414 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6428 | 4 | — | 0110-giac-2.js |
| closeForm | 6432 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6444 | 4 | — | 0110-giac-2.js |
| focusBox | 6451 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6460 | 11 | — | 0110-giac-2.js |
| formEnter | 6474 | 17 | — | 0110-giac-2.js |
| formChanged | 6491 | 67 | — | 0110-giac-2.js |
| revealResult | 6562 | 14 | — | 0110-giac-2.js |
| formInsert | 6577 | 17 | — | 0110-giac-2.js |
| formCalculate | 6594 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6627 | 8 | — | 0110-giac-2.js |
| formRestore | 6635 | 8 | — | 0110-giac-2.js |
| formRemember | 6644 | 19 | — | 0110-giac-2.js |
| keepDraft | 6666 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6671 | 5 | — | 0110-giac-2.js |
| formStep | 6677 | 14 | — | 0110-giac-2.js |
| formClear | 6691 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6702 | 23 | — | 0110-giac-2.js |
| matrixCells | 6726 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6736 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6749 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6766 | 11 | — | 0110-giac-2.js |
| pasteValue | 6779 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6787 | 10 | — | 0110-giac-2.js |
| pastedValues | 6798 | 12 | — | 0110-giac-2.js |
| pasteText | 6812 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6818 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6885 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6894 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6923 | 27 | — | 0110-giac-2.js |
| parseBlock | 6950 | 17 | — | 0110-giac-2.js |
| formPaste | 6967 | 42 | — | 0110-giac-2.js |
| splitTop | 7011 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7022 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7065 | 8 | — | 0110-giac-2.js |
| hasX | 7079 | 1 | — | 0110-giac-2.js |
| r6 | 7080 | 1 | — | 0110-giac-2.js |
| eqVars | 7081 | 4 | — | 0110-giac-2.js |
| formGraphable | 7085 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7105 | 11 | — | 0110-giac-2.js |
| around | 7116 | 1 | — | 0110-giac-2.js |
| pairText | 7117 | 1 | — | 0110-giac-2.js |
| formGraph | 7118 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7202 | 11 | — | 0120-giac-3.js |
| plotSystem | 7214 | 15 | — | 0120-giac-3.js |
| matrixRows | 7240 | 15 | — | 0120-giac-3.js |
| graphRoute | 7255 | 32 | — | 0120-giac-3.js |
| graphOf | 7287 | 23 | — | 0120-giac-3.js |
| graphLabel | 7311 | 2 | — | 0120-giac-3.js |
| plottable | 7318 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7327 | 1 | — | 0120-giac-3.js |
| beforeClose | 7329 | 4 | — | 0120-giac-3.js |
| selectBox | 7335 | 17 | — | 0120-giac-3.js |
| firstPart | 7354 | 5 | — | 0120-giac-3.js |
| referenceParts | 7372 | 1 | — | 0120-giac-3.js |
| referenceText | 7373 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7374 | 1 | — | 0120-giac-3.js |
| lineRefs | 7376 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7377 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7399 | 16 | — | 0120-giac-3.js |
| rowValue | 7445 | 7 | — | 0120-giac-3.js |
| insertText | 7455 | 8 | — | 0120-giac-3.js |
| wrapValue | 7463 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7477 | 7 | — | 0120-giac-3.js |
| roundHowText | 7485 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7491 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7516 | 4 | — | 0120-giac-3.js |
| wideDec | 7523 | 1 | — | 0120-giac-3.js |
| withZeros | 7525 | 5 | — | 0120-giac-3.js |
| sureZeros | 7531 | 11 | — | 0120-giac-3.js |
| halfUlp | 7543 | 6 | — | 0120-giac-3.js |
| keptValue | 7556 | 7 | — | 0120-giac-3.js |
| applyUnc | 7565 | 12 | — | 0120-giac-3.js |
| settlePM | 7581 | 1 | — | 0120-giac-3.js |
| settleUnc | 7586 | 22 | — | 0120-giac-3.js |
| pmRight | 7625 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7626 | 1 | — | 0120-giac-3.js |
| lossKind | 7627 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7642 | 1 | — | 0120-giac-3.js |
| lossFound | 7645 | 17 | — | 0120-giac-3.js |
| settleLoss | 7664 | 31 | — | 0120-giac-3.js |
| lossPreview | 7697 | 6 | — | 0120-giac-3.js |
| decParts | 7705 | 6 | — | 0120-giac-3.js |
| sigDigits | 7712 | 1 | — | 0120-giac-3.js |
| roundSig | 7714 | 12 | — | 0120-giac-3.js |
| decAgree | 7727 | 7 | — | 0120-giac-3.js |
| curPrecision | 7735 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7739 | 1 | — | 0120-giac-3.js |
| ansBack | 7755 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7773 | 1 | — | 0120-giac-3.js |
| bigGet | 7779 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7782 | 1 | — | 0120-giac-3.js |
| bigTried | 7783 | 1 | — | 0120-giac-3.js |
| hpGet | 7784 | 1 | — | 0120-giac-3.js |
| selUnc | 7788 | 5 | — | 0120-giac-3.js |
| lineUsable | 7794 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7796 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7800 | 5 | — | 0120-giac-3.js |
| refApprox | 7806 | 12 | — | 0120-giac-3.js |
| refineRefs | 7822 | 31 | — | 0120-giac-3.js |
| askExact | 7859 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7867 | 10 | — | 0120-giac-3.js |
| knowSure | 7879 | 26 | — | 0120-giac-3.js |
| sureRefs | 7906 | 1 | — | 0120-giac-3.js |
| lineAgain | 7912 | 1 | — | 0120-giac-3.js |
| bigExact | 7913 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7955 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7967 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7973 | 4 | — | 0120-giac-3.js |
| insertResult | 7978 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8016 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8025 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8027 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8033 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8034 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8042 | 1 | — | 0120-giac-3.js |
| renderHistory | 8050 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8089 | 4 | — | 0120-giac-3.js |
| drawOlder | 8093 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8108 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8112 | 12 | — | 0120-giac-3.js |
| historyItem | 8125 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8188 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8214 | 16 | — | 0120-giac-3.js |
| oneItems | 8236 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8237 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8238 | 11 | — | 0120-giac-3.js |
| oneLines | 8249 | 14 | — | 0120-giac-3.js |
| edgeFade | 8265 | 6 | — | 0120-giac-3.js |
| fadeSel | 8275 | 1 | — | 0120-giac-3.js |
| fadesIn | 8276 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8289 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8298 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8324 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8375 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8376 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8384 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8418 | 92 | — | 0120-giac-3.js |
| functionOfX | 8513 | 8 | — | 0120-giac-3.js |
| outerParens | 8522 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8541 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8600 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8610 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8620 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8633 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8637 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8649 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8662 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8665 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8685 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8691 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8692 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8699 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8729 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8730 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8734 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8754 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8872 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8919 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9108 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9173 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9205 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9226 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10340 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10354 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10357 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10363 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10364 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10381 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10385 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10386 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10398 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10409 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10471 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10510 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10639 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10681 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10688 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10689 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10701 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10702 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10703 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10704 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10710 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10736 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10744 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10810 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10852 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10861 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10870 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10879 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10889 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10903 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10919 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10924 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10936 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10937 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10939 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10942 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10949 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10961 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10962 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10964 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10973 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10988 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10999 | 1 | — | 0150-a-line-of-the.js |
| withAns | 11000 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 11017 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11033 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11048 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11062 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11063 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11065 | 43 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11113 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11131 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11139 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11160 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11161 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11172 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11185 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11219 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11233 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11387 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11396 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11414 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11423 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11444 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11450 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11471 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11477 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11487 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11502 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11534 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11539 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11578 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11607 | 17 | — | 0150-a-line-of-the.js |
| panel | 11626 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11671 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11740 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11748 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11769 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11774 | 14 | — | 0160-examples.js |
| runStarter | 11788 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11798 | 1 | — | 0160-examples.js |
| useExample | 11940 | 5 | — | 0160-examples.js |
| openExamples | 11945 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11979 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12014 | 7 | — | 0170-catalogs.js |
| catName | 12058 | 1 | — | 0170-catalogs.js |
| openCatalog | 12177 | 73 | — | 0170-catalogs.js |
| catalogRow | 12250 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12284 | 11 | — | 0170-catalogs.js |
| useItem | 12295 | 5 | — | 0170-catalogs.js |
| unitText | 12337 | 5 | — | 0170-catalogs.js |
| loadSugData | 12342 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12349 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12377 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12393 | 15 | — | 0170-catalogs.js |
| unitsIn | 12410 | 14 | — | 0170-catalogs.js |
| unitNote | 12424 | 1 | — | 0170-catalogs.js |
| conversionChips | 12459 | 13 | — | 0170-catalogs.js |
| nameChips | 12474 | 40 | — | 0170-catalogs.js |
| unitCategory | 12515 | 4 | — | 0170-catalogs.js |
| showSuggest | 12519 | 11 | — | 0170-catalogs.js |
| applySuggest | 12531 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12552 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12594 | 62 | — | 0170-catalogs.js |
| argContext | 12661 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12679 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12715 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12743 | 1 | — | 0180-plot.js |
| topParts | 12745 | 12 | — | 0180-plot.js |
| topEquals | 12758 | 9 | — | 0180-plot.js |
| lineItems | 12770 | 28 | — | 0180-plot.js |
| equal2dKey | 12802 | 1 | — | 0180-plot.js |
| equal2dFor | 12803 | 9 | — | 0180-plot.js |
| plotItems | 12812 | 7 | — | 0180-plot.js |
| itemDefines | 12822 | 1 | — | 0180-plot.js |
| boxKind | 12836 | 1 | — | 0180-plot.js |
| tRange | 12838 | 1 | — | 0180-plot.js |
| sampleCurve | 12840 | 27 | — | 0180-plot.js |
| marchCells | 12869 | 48 | — | 0180-plot.js |
| gridAxis | 12917 | 1 | — | 0180-plot.js |
| computeImplicit | 12919 | 50 | — | 0180-plot.js |
| implicitWindow | 12970 | 8 | — | 0180-plot.js |
| shownExpr | 12981 | 1 | — | 0180-plot.js |
| setItems | 12982 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13022 | 1 | — | 0190-sliders.js |
| sliderLetters | 13024 | 10 | — | 0190-sliders.js |
| withSliders | 13035 | 7 | — | 0190-sliders.js |
| sliderOf | 13045 | 9 | — | 0190-sliders.js |
| sliderSet | 13054 | 5 | — | 0190-sliders.js |
| sliderValues | 13059 | 5 | — | 0190-sliders.js |
| sliderShown | 13064 | 1 | — | 0190-sliders.js |
| sliderBox | 13067 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13195 | 22 | — | 0190-sliders.js |
| sliderGif | 13219 | 39 | — | 0190-sliders.js |
| frameWithBand | 13259 | 12 | — | 0190-sliders.js |
| closedCurve | 13273 | 6 | — | 0190-sliders.js |
| selfCrossings | 13285 | 35 | — | 0190-sliders.js |
| crossesItself | 13320 | 38 | — | 0190-sliders.js |
| overlapShare | 13361 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13397 | 1 | — | 0190-sliders.js |
| curveValue | 13398 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13414 | 23 | — | 0190-sliders.js |
| computeCurves | 13437 | 12 | — | 0190-sliders.js |
| curvesBox | 13450 | 8 | — | 0190-sliders.js |
| drawCurves | 13458 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13478 | 10 | — | 0190-sliders.js |
| openPlot | 13488 | 204 | — | 0190-sliders.js |
| openPlotWith | 13700 | 30 | — | 0190-sliders.js |
| askEngine | 13735 | 4 | — | 0190-sliders.js |
| askNumber | 13744 | 4 | — | 0190-sliders.js |
| askText | 13750 | 1 | — | 0190-sliders.js |
| noAnswer | 13753 | 1 | — | 0190-sliders.js |
| withoutC | 13757 | 8 | — | 0190-sliders.js |
| applyPending | 13766 | 45 | — | 0190-sliders.js |
| compute | 13811 | 98 | — | 0190-sliders.js |
| autoView | 13909 | 50 | — | 0190-sliders.js |
| ctlRoom | 13960 | 4 | — | 0190-sliders.js |
| withoutRoom | 13965 | 5 | — | 0190-sliders.js |
| gifRoom | 13971 | 5 | — | 0190-sliders.js |
| niceStep | 13976 | 6 | — | 0190-sliders.js |
| engineNum | 13983 | 3 | — | 0190-sliders.js |
| fmt | 13987 | 7 | — | 0190-sliders.js |
| gridValues | 13996 | 8 | — | 0190-sliders.js |
| viewOk | 14005 | 4 | — | 0190-sliders.js |
| draw | 14009 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14120 | 27 | — | 0190-sliders.js |
| shortValue | 14149 | 10 | — | 0190-sliders.js |
| zoom | 14159 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14190 | 134 | — | 0190-sliders.js |
| showPoint | 14324 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14350 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14398 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14399 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14404 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14420 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14424 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14425 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14440 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14469 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14479 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14500 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14552 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14556 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14557 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14559 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14563 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14574 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14585 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14595 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14621 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14637 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14658 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14665 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14672 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14691 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14709 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14711 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14724 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14751 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14753 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14758 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14771 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14779 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14781 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14801 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14824 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14830 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14837 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14856 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14887 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14899 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14912 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14914 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14919 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14925 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14926 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14928 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14929 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14936 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14947 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14975 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15043 | 62 | — | 0230-area.js |
| syncAreaBox | 15106 | 8 | — | 0230-area.js |
| setAreaOpen | 15116 | 11 | — | 0230-area.js |
| revToggled | 15129 | 11 | — | 0230-area.js |
| revFailed | 15148 | 6 | — | 0230-area.js |
| revLit | 15154 | 1 | — | 0230-area.js |
| revTo3d | 15155 | 25 | — | 0230-area.js |
| revHint | 15182 | 13 | — | 0230-area.js |
| revReady | 15197 | 7 | — | 0230-area.js |
| buildShapes | 15208 | 27 | — | 0230-area.js |
| buildShapes2d | 15235 | 1 | — | 0230-area.js |
| drawShape2d | 15238 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15250 | 23 | — | 0230-area.js |
| areaG | 15273 | 1 | — | 0230-area.js |
| areaTyped | 15277 | 1 | — | 0230-area.js |
| areaPairChanged | 15278 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15350 | 16 | — | 0230-area.js |
| findCrossings | 15370 | 35 | — | 0230-area.js |
| crossingsOver | 15408 | 12 | — | 0230-area.js |
| niceNumber | 15422 | 14 | — | 0230-area.js |
| short | 15436 | 1 | — | 0230-area.js |
| numberPart | 15438 | 4 | — | 0230-area.js |
| splitRoots | 15443 | 8 | — | 0230-area.js |
| computeArea | 15454 | 11 | — | 0230-area.js |
| areaKey | 15466 | 4 | — | 0230-area.js |
| showAreaMode | 15470 | 7 | — | 0230-area.js |
| setAreaMode | 15477 | 11 | — | 0230-area.js |
| revealArea | 15489 | 9 | — | 0230-area.js |
| computeAreaOnly | 15499 | 75 | — | 0230-area.js |
| seriesY | 15576 | 11 | — | 0230-area.js |
| drawArea | 15587 | 88 | — | 0230-area.js |
| fmtK | 15676 | 5 | — | 0230-area.js |
| revState | 15682 | 4 | — | 0230-area.js |
| revUndoable | 15686 | 12 | — | 0230-area.js |
| revRestore | 15698 | 7 | — | 0230-area.js |
| revOpen | 15706 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15725 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15726 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15728 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15733 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15745 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15748 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15763 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15797 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15804 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15812 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15833 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15843 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15847 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15902 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15904 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16042 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16069 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16151 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16295 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16327 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16340 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16356 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16357 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16359 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16371 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16384 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16391 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16395 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16406 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16612 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16629 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16794 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16812 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16815 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16839 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16859 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16866 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16891 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16904 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16970 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17083 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17118 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17131 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17161 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17183 | 1 | — | 0260-volume.js |
| shapeTo3d | 17185 | 7 | — | 0260-volume.js |
| buildVolume3d | 17192 | 143 | — | 0260-volume.js |
| volumeAuto | 17337 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17349 | 6 | — | 0260-volume.js |
| drawSphere | 17357 | 26 | — | 0260-volume.js |
| clearVolume | 17384 | 8 | — | 0260-volume.js |
| setVolumeShade | 17394 | 15 | — | 0260-volume.js |
| solidNow | 17417 | 7 | — | 0260-volume.js |
| showSolidValues | 17424 | 17 | — | 0260-volume.js |
| solidRefresh | 17442 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17447 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17454 | 30 | — | 0260-volume.js |
| volumeSetup | 17485 | 10 | — | 0260-volume.js |
| realRegion | 17505 | 10 | — | 0260-volume.js |
| findRealRegion | 17515 | 58 | — | 0260-volume.js |
| signChanges | 17574 | 9 | — | 0260-volume.js |
| polar | 17583 | 1 | — | 0260-volume.js |
| regionExpr | 17586 | 6 | — | 0260-volume.js |
| regionNumeric | 17594 | 10 | — | 0260-volume.js |
| regionDigits | 17605 | 1 | — | 0260-volume.js |
| regionExact | 17611 | 1 | — | 0260-volume.js |
| regionIntegral | 17614 | 9 | — | 0260-volume.js |
| aboutValue | 17624 | 1 | — | 0260-volume.js |
| computeVolume | 17627 | 32 | — | 0260-volume.js |
| encOffer | 17662 | 9 | — | 0260-volume.js |
| computeSurface | 17673 | 64 | — | 0260-volume.js |
| encD | 17760 | 1 | — | 0260-volume.js |
| encGrid | 17762 | 5 | — | 0260-volume.js |
| encParts | 17768 | 22 | — | 0260-volume.js |
| encEdge | 17792 | 14 | — | 0260-volume.js |
| nearSimples | 17807 | 12 | — | 0260-volume.js |
| nearSimple | 17819 | 1 | — | 0260-volume.js |
| shiftSq | 17821 | 1 | — | 0260-volume.js |
| encValues | 17823 | 1 | — | 0260-volume.js |
| encRound | 17825 | 39 | — | 0260-volume.js |
| encRect | 17866 | 33 | — | 0260-volume.js |
| encSum | 17901 | 28 | — | 0260-volume.js |
| encNumeric | 17931 | 6 | — | 0260-volume.js |
| encText | 17938 | 12 | — | 0260-volume.js |
| encExpr | 17952 | 13 | — | 0260-volume.js |
| encIntegral | 17967 | 20 | — | 0260-volume.js |
| encRegion | 17990 | 34 | — | 0260-volume.js |
| computeEnclosed | 18025 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18115 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18116 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18129 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18141 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18162 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18164 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18264 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18337 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18354 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18354 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18356 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18363 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18378 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18386 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18392 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18426 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18436 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18448 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18532 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18538 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18547 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18619 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18621 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18630 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18655 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18686 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18752 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18772 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18785 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18796 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18797 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18803 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18853 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18854 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18860 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18884 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18893 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18924 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18931 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18934 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18941 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18959 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18963 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18987 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18994 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18999 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19000 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19184 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19197 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19247 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19255 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19271 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19305 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19323 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19324 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19331 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19337 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19349 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19354 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19369 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19388 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19409 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19459 | 10 | — | 0290-3d-plot-1.js |
| labText | 19470 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19473 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19474 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19485 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19500 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19505 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19524 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19539 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19568 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19570 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19572 | 1 | — | 0290-3d-plot-1.js |
| digits | 19574 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19584 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19588 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19595 | 29 | — | 0290-3d-plot-1.js |
| digText | 19625 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19634 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19636 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19638 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19642 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19654 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19734 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19743 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19759 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19766 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19939 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19966 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19995 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20016 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20028 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20041 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20054 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20112 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20115 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20144 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20222 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20253 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20294 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20339 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20346 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20352 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20361 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20366 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20372 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20373 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20374 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20378 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20379 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20380 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20388 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20440 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20464 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20521 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20551 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20582 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20606 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20613 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20668 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20675 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20886 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20905 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20948 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20951 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20952 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20954 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20958 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20964 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21079 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21128 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21148 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21283 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21296 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21353 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21474 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21639 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21682 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21882 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21903 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21905 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21916 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21935 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21966 | 1 | — | 0310-3d-plot-3.js |
| pp | 21968 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21971 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21978 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21988 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21995 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22033 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22073 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22081 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22088 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22118 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22120 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22127 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22144 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22158 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22233 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22348 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22418 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22447 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22500 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22525 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22584 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22596 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22848 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22852 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23635 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23648 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23669 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23700 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23920 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23921 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23923 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23932 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23933 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23935 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23938 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23939 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23945 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23956 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23957 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23970 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24003 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24017 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24037 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24060 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24084 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24105 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24120 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24140 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24166 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24176 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24200 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24213 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24239 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24776 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24782 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24784 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24803 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24861 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24865 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24871 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24879 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24891 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25095 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25098 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25101 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25102 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25103 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25129 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25136 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25148 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25157 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25177 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25200 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25206 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25210 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25229 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25267 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25311 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25345 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25347 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25348 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25354 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25356 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25368 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25381 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25393 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25404 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25423 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25436 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25458 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25465 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25477 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25482 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25527 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25555 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25570 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25607 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25675 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25895 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25920 | 14 | — | 0380-user-definitions.js |
| noteNames | 25935 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25951 | 26 | — | 0380-user-definitions.js |
| renameDef | 25981 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25990 | 1 | — | 0380-user-definitions.js |
| openDefs | 25991 | 147 | — | 0380-user-definitions.js |
| updateVarsBtn | 26139 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26147 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26166 | 9 | — | 0390-exchange-rates.js |
| openRates | 26175 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26209 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26219 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26220 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26229 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26240 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26250 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26294 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26315 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26327 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26340 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26353 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26354 | 28 | — | 0400-history-search-selection.js |
| selKey | 26387 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26388 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26412 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26437 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26445 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26473 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26481 | 12 | — | 0400-history-search-selection.js |
| selMore | 26493 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26566 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26571 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26583 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26584 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26600 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26609 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26634 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26659 | 12 | — | 0410-memory-keys.js |
| showMemory | 26671 | 6 | — | 0410-memory-keys.js |
| memOp | 26683 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26700 | 3 | — | 0410-memory-keys.js |
| memAdd | 26703 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26754 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26771 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26781 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26787 | 5 | — | 0420-what-is-new.js |
| closeNews | 26794 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26795 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26840 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26863 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26864 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26867 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26878 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26880 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26909 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26919 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26924 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26933 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26983 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26985 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27001 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27010 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27019 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27037 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27059 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27077 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27086 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27103 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27106 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27112 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27121 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27131 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27142 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27166 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27187 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27188 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27202 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27208 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27214 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27229 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27333 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27340 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27368 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27374 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27383 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27390 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27399 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27404 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27409 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27410 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27411 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27420 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27425 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27436 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27443 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27467 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27470 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27487 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27518 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27525 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27528 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27531 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27535 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27546 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27565 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27784 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27802 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27804 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27812 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27815 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27824 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27831 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27838 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27866 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27867 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27871 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27883 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27897 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27959 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27992 | 83 | — | 0440-everyday-calculations.js |
| splitExact | 28083 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28096 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28129 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28192 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28194 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28230 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28237 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28239 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28240 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28242 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28242 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28243 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28245 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28247 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28248 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28251 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28255 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28255 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28257 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28258 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28259 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28261 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28263 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28276 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28282 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28285 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28286 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28290 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28351 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28361 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28371 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28474 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28549 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28599 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28672 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28712 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28717 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28723 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28781 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28788 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28790 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28810 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28811 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28812 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28814 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28817 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28818 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28864 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28879 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28883 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28889 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28895 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28941 | 1 | — | 0450-conversion.js |
| fuelFrom | 28942 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28945 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28964 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28966 | 5 | — | 0460-statistics-1.js |
| statNum | 28972 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28987 | 5 | — | 0460-statistics-1.js |
| statVal | 28996 | 4 | — | 0460-statistics-1.js |
| statPlain | 29008 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29019 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29031 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29043 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29056 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29063 | 4 | — | 0460-statistics-1.js |
| statMedian | 29073 | 1 | — | 0460-statistics-1.js |
| statSum | 29077 | 5 | — | 0460-statistics-1.js |
| statOne | 29083 | 17 | — | 0460-statistics-1.js |
| allSame | 29103 | 1 | — | 0460-statistics-1.js |
| statLine | 29106 | 17 | — | 0460-statistics-1.js |
| statR2 | 29125 | 10 | — | 0460-statistics-1.js |
| statModels | 29136 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29255 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29265 | 14 | — | 0460-statistics-1.js |
| slipKey | 29307 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29309 | 155 | — | 0460-statistics-1.js |
| importDecode | 29479 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29496 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29517 | 7 | — | 0460-statistics-1.js |
| importParse | 29525 | 33 | — | 0460-statistics-1.js |
| importFailText | 29558 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29569 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29584 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29659 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29683 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29689 | 2 | — | 0460-statistics-1.js |
| noteWord | 29693 | 1 | — | 0460-statistics-1.js |
| noteUses | 29695 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29709 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30385 | 9 | — | 0460-statistics-1.js |
| DISTS | 30395 | 7 | — | 0460-statistics-1.js |
| distCheck | 30404 | 7 | — | 0460-statistics-1.js |
| distPdf | 30412 | 14 | — | 0460-statistics-1.js |
| distMoments | 30447 | 7 | — | 0470-statistics-2.js |
| distRange | 30454 | 8 | — | 0470-statistics-2.js |
| distExpr | 30468 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30485 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30528 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30556 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30572 | 8 | — | 0470-statistics-2.js |
| tickNum | 30580 | 1 | — | 0470-statistics-2.js |
| binStep | 30584 | 10 | — | 0470-statistics-2.js |
| statPoly | 30595 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30616 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30618 | 1 | — | 0470-statistics-2.js |
| statsNow | 30624 | 1 | — | 0470-statistics-2.js |
| statsWith | 30631 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30643 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30666 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30680 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31418 | 179 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31803 | 1 | — | 0480-tools-1.js |
| toolMatches | 31804 | 6 | — | 0480-tools-1.js |
| toolTexts | 31815 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31828 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31837 | 4 | — | 0480-tools-1.js |
| toolMoment | 31846 | 1 | — | 0480-tools-1.js |
| toolCopy | 31847 | 1 | — | 0480-tools-1.js |
| toolKeep | 31848 | 1 | — | 0480-tools-1.js |
| toolMemo | 31850 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31851 | 1 | — | 0480-tools-1.js |
| itApi | 31852 | 8 | — | 0480-tools-1.js |
| loadCAD | 31861 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31867 | 4 | — | 0480-tools-1.js |
| cadApi | 31871 | 12 | — | 0480-tools-1.js |
| openCAD | 31883 | 4 | — | 0480-tools-1.js |
| pickCad | 31889 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31914 | 8 | — | 0480-tools-1.js |
| cadArrived | 31922 | 26 | — | 0480-tools-1.js |
| loadAR | 31949 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31952 | 4 | — | 0480-tools-1.js |
| arApi | 31958 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31965 | 3 | — | 0480-tools-1.js |
| loadTech | 31971 | 4 | — | 0480-tools-1.js |
| jsonOf | 31975 | 1 | — | 0480-tools-1.js |
| techApi | 31976 | 23 | — | 0480-tools-1.js |
| openTech | 31999 | 3 | — | 0480-tools-1.js |
| addToolLine | 32004 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32018 | 1 | — | 0480-tools-1.js |
| itKindOf | 32023 | 15 | — | 0480-tools-1.js |
| itWork | 32038 | 4 | — | 0480-tools-1.js |
| itPreview | 32043 | 8 | — | 0480-tools-1.js |
| itCommit | 32052 | 8 | — | 0480-tools-1.js |
| updateItBand | 32063 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32079 | 3 | — | 0480-tools-1.js |
| useTool | 32082 | 11 | — | 0480-tools-1.js |
| toolRow | 32093 | 5 | — | 0480-tools-1.js |
| openTools | 32098 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32164 | 2 | — | 0480-tools-1.js |
| PV | 32167 | 23 | — | 0480-tools-1.js |
| PHYS | 32192 | 144 | — | 0480-tools-1.js |
| sigDigits | 32337 | 8 | — | 0480-tools-1.js |
| sigRound | 32347 | 13 | — | 0480-tools-1.js |
| unitShow | 32361 | 1 | — | 0480-tools-1.js |
| supNum | 32362 | 1 | — | 0480-tools-1.js |
| unitDim | 32365 | 8 | — | 0480-tools-1.js |
| physValue | 32375 | 14 | — | 0480-tools-1.js |
| physParse | 32390 | 6 | — | 0480-tools-1.js |
| physSolve | 32397 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32438 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32639 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32640 | 1 | — | 0480-tools-1.js |
| prRng | 32643 | 5 | — | 0480-tools-1.js |
| prGcd | 32648 | 1 | — | 0480-tools-1.js |
| prQ | 32649 | 1 | — | 0480-tools-1.js |
| prQtext | 32650 | 1 | — | 0480-tools-1.js |
| prPoly | 32653 | 9 | — | 0480-tools-1.js |
| prMake | 32663 | 75 | — | 0480-tools-1.js |
| prSteps | 32739 | 1 | — | 0480-tools-1.js |
| prAsk | 32740 | 6 | — | 0480-tools-1.js |
| prAnswer | 32747 | 8 | — | 0480-tools-1.js |
| prParts | 32756 | 7 | — | 0480-tools-1.js |
| prJudge | 32764 | 23 | — | 0480-tools-1.js |
| prHint | 32788 | 11 | — | 0480-tools-1.js |
| prRedo | 32799 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32800 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32801 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32805 | 2 | — | 0480-tools-1.js |
| prIsIT | 32807 | 1 | — | 0480-tools-1.js |
| prSub | 32808 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32809 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32810 | 76 | — | 0480-tools-1.js |
| prAskIT | 32886 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32912 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32924 | 18 | — | 0480-tools-1.js |
| prHintIT | 32943 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32971 | 32 | — | 0480-tools-1.js |
| itGoName | 33119 | 6 | — | 0490-tools-2.js |
| itGo | 33125 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33130 | 23 | — | 0490-tools-2.js |
| openITIndex | 33153 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33167 | 13 | — | 0490-tools-2.js |
| prPrint | 33180 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33190 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33300 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33384 | 1 | — | 0490-tools-2.js |
| cardOf | 33393 | 1 | — | 0490-tools-2.js |
| levelName | 33394 | 1 | — | 0490-tools-2.js |
| openLearn | 33395 | 30 | — | 0490-tools-2.js |
| cardGraph | 33426 | 34 | — | 0490-tools-2.js |
| cardExample | 33464 | 18 | — | 0490-tools-2.js |
| cardSection | 33482 | 1 | — | 0490-tools-2.js |
| symLearned | 33499 | 1 | — | 0490-tools-2.js |
| symDictInto | 33500 | 26 | — | 0490-tools-2.js |
| symExample | 33530 | 7 | — | 0490-tools-2.js |
| symSlider | 33538 | 25 | — | 0490-tools-2.js |
| openSymCard | 33564 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33591 | 33 | — | 0490-tools-2.js |
| openCard | 33625 | 34 | — | 0490-tools-2.js |
| autoArgs | 33660 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33670 | 27 | — | 0490-tools-2.js |
| keyWhere | 33701 | 8 | — | 0490-tools-2.js |
| howShown | 33709 | 1 | — | 0490-tools-2.js |
| howGo | 33710 | 1 | — | 0490-tools-2.js |
| howRow | 33711 | 9 | — | 0490-tools-2.js |
| cardForLine | 33721 | 24 | — | 0490-tools-2.js |
| cardKeys | 33746 | 1 | — | 0490-tools-2.js |
| cardHow | 33751 | 7 | — | 0490-tools-2.js |
| lsE | 33759 | 1 | — | 0490-tools-2.js |
| lsS | 33760 | 1 | — | 0490-tools-2.js |
| ownText | 33762 | 1 | — | 0490-tools-2.js |
| lessonFill | 33773 | 10 | — | 0490-tools-2.js |
| prHow | 33785 | 1 | — | 0490-tools-2.js |
| unitSheet | 33788 | 10 | — | 0490-tools-2.js |
| newestLine | 33801 | 1 | — | 0490-tools-2.js |
| openToolId | 33802 | 1 | — | 0490-tools-2.js |
| open3dTry | 33803 | 7 | — | 0490-tools-2.js |
| needLine | 33810 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33811 | 36 | — | 0490-tools-2.js |
| openAppCard | 33847 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33866 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33871 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33879 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33891 | 8 | — | 0500-lists.js |
| openLists | 33899 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33909 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33975 | 2 | — | 0510-result-actions.js |
| copyActs | 33977 | 1 | — | 0510-result-actions.js |
| valueSheet | 33978 | 6 | — | 0510-result-actions.js |
| resultSheet | 33992 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34005 | 7 | — | 0510-result-actions.js |
| keepResult | 34019 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34192 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34397 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34434 | 11 | — | 0520-settings.js |
| fitBar | 34451 | 8 | — | 0520-settings.js |
| fitEntry | 34469 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34485 | 10 | — | 0520-settings.js |
| precisionSheet | 34496 | 14 | — | 0520-settings.js |
| cycle | 34510 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34536 | 5 | — | 0530-about.js |
| shareApp | 34542 | 6 | — | 0530-about.js |
| sendFeedback | 34550 | 9 | — | 0530-about.js |
| openAbout | 34559 | 51 | — | 0530-about.js |
| loadLicenses | 34611 | 10 | — | 0530-about.js |
| openLicenses | 34621 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34651 | 1 | — | 0540-pro.js |
| proPrompt | 34657 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34694 | 5 | — | 0540-pro.js |
| openTerms | 34702 | 1 | — | 0540-pro.js |
| cautionLine | 34708 | 4 | — | 0540-pro.js |
| joinSentences | 34713 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34718 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34730 | 1 | — | 0540-pro.js |
| PRO_LINE | 34732 | 24 | — | 0540-pro.js |
| PRO_INFO | 34757 | 32 | — | 0540-pro.js |
| proFeatures | 34793 | 7 | — | 0540-pro.js |
| proIco | 34823 | 6 | — | 0540-pro.js |
| freeFeatures | 34830 | 6 | — | 0540-pro.js |
| openPro | 34836 | 7 | — | 0540-pro.js |
| proStrip | 34847 | 18 | — | 0540-pro.js |
| fillPro | 34865 | 78 | — | 0540-pro.js |
| buyPro | 34943 | 4 | — | 0540-pro.js |
| restorePro | 34947 | 5 | — | 0540-pro.js |
| proChanged | 34953 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34969 | 30 | — | 0550-export.js |
| plainNumber | 35004 | 4 | — | 0550-export.js |
| clearHistImport | 35016 | 4 | histImport | 0550-export.js |
| importHistory | 35020 | 6 | histImport | 0550-export.js |
| csvContext | 35041 | 6 | — | 0550-export.js |
| readContext | 35047 | 13 | — | 0550-export.js |
| mapSnapshot | 35060 | 1 | — | 0550-export.js |
| fitFormOk | 35065 | 1 | — | 0550-export.js |
| histArith | 35071 | 28 | — | 0550-export.js |
| histValueOk | 35099 | 1 | — | 0550-export.js |
| histDec | 35107 | 1 | — | 0550-export.js |
| histKindCell | 35115 | 1 | — | 0550-export.js |
| histValueCell | 35122 | 1 | — | 0550-export.js |
| histSolFits | 35125 | 9 | — | 0550-export.js |
| histValueFits | 35137 | 21 | — | 0550-export.js |
| histToolFromFile | 35162 | 15 | — | 0550-export.js |
| histKeyExpr | 35178 | 1 | — | 0550-export.js |
| histFromComma | 35180 | 7 | — | 0550-export.js |
| histFromFile | 35191 | 6 | — | 0550-export.js |
| histExprFromFile | 35200 | 4 | — | 0550-export.js |
| histMinute | 35206 | 1 | — | 0550-export.js |
| histFileSame | 35219 | 23 | — | 0550-export.js |
| histAnswerKey | 35245 | 6 | — | 0550-export.js |
| histSameLine | 35254 | 2 | — | 0550-export.js |
| renumberRead | 35260 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35275 | 6 | — | 0550-export.js |
| parseHistoryFile | 35282 | 91 | — | 0550-export.js |
| histCsvKey | 35398 | 1 | — | 0550-export.js |
| readHistoryFile | 35407 | 85 | histPinned | 0550-export.js |
| historyFileText | 35496 | 1 | — | 0550-export.js |
| exportHistory | 35499 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35530 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35535 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35543 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35553 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35559 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35568 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35586 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35616 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35639 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35646 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35681 | 7 | — | 0570-back-pause.js |
| resetKeys | 35692 | 5 | — | 0570-back-pause.js |
| resetSheet | 35697 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35722 | 12 | — | 0570-back-pause.js |
| undoReady | 35736 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35740 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35742 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35745 | 7 | — | 0570-back-pause.js |
| resetAll | 35752 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35782 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35791 | 23 | — | 0570-back-pause.js |
| defsOf | 35814 | 1 | — | 0570-back-pause.js |
| namesGone | 35816 | 10 | — | 0570-back-pause.js |
| putBackLater | 35829 | 7 | — | 0570-back-pause.js |
| lostSheet | 35838 | 10 | — | 0570-back-pause.js |
| resetUndo | 35848 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35909 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35918 | 4 | — | 0570-back-pause.js |
| plainObj | 35922 | 1 | — | 0570-back-pause.js |
| keptInner | 35924 | 1 | — | 0570-back-pause.js |
| nameOk | 35926 | 1 | — | 0570-back-pause.js |
| textOk | 35927 | 1 | — | 0570-back-pause.js |
| defVarOk | 35928 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35929 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35932 | 2 | — | 0570-back-pause.js |
| backupValue | 35935 | 57 | — | 0570-back-pause.js |
| backupCheck | 35995 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36044 | 4 | — | 0570-back-pause.js |
| utf8Size | 36069 | 10 | — | 0570-back-pause.js |
| megabytes | 36079 | 1 | — | 0570-back-pause.js |
| groupedInt | 36080 | 1 | — | 0570-back-pause.js |
| backupOver | 36082 | 35 | — | 0570-back-pause.js |
| backupData | 36118 | 24 | — | 0570-back-pause.js |
| backupExport | 36142 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36179 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36193 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36211 | 13 | — | 0570-back-pause.js |
| backupArrived | 36225 | 7 | — | 0570-back-pause.js |
| backupSheet | 36233 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36263 | 1 | — | 0570-back-pause.js |
| defineEach | 36265 | 12 | — | 0570-back-pause.js |
| backupApply | 36277 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36328 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36329 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36362 | 3 | — | 0580-boot.js |
| activeSkin | 36365 | 1 | — | 0580-boot.js |
| skinFace | 36367 | 6 | — | 0580-boot.js |
| openSettingAt | 36374 | 8 | — | 0580-boot.js |
| openThemes | 36383 | 5 | — | 0580-boot.js |
| closeSkinTip | 36393 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36394 | 21 | skinTip | 0580-boot.js |
| tellBars | 36418 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36428 | 7 | — | 0580-boot.js |
| addKeyHint | 36436 | 4 | — | 0580-boot.js |
| syncKeyHints | 36440 | 6 | — | 0580-boot.js |
| fitKeyHints | 36448 | 13 | — | 0580-boot.js |
| applyTheme | 36462 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36493 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36517 | 20 | — | 0580-boot.js |
| chooseLanguage | 36540 | 5 | — | 0580-boot.js |
| langAutoLabel | 36546 | 5 | — | 0580-boot.js |
| langAutoNote | 36551 | 1 | — | 0580-boot.js |
| setLanguage | 36552 | 25 | — | 0580-boot.js |
| boot | 36601 | 28 | — | 0580-boot.js |
| startupMark | 36634 | 8 | — | 0580-boot.js |
| startEngine | 36642 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
