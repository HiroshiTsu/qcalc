# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,040、ページの関数の一番上の関数 1,786、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24590 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32704 | 747 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31720 | 684 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26007 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5711 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33614 | 256 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24334 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27461 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29527 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14673 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36468 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18036 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26676 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23419 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9669 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20725 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34760 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22412 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21497 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18259 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23211 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 12103 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31316 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27858 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18823 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34457 | 146 | tools | 0480-tools-1.js |
| revShells | 17515 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17779 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5021 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15377 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12272 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1862 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2857 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1684 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11411 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1869 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2362 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28039 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8785 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2824 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28152 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31592 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1866 | 57 | 2 | keepLine, releaseKept |
| histSel | 1844 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1871 | 8 | 2 | liveCell, liveCellOff |
| page | 2153 | 8 | 2 | setPage, settingsChanged |
| sugData | 13423 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1846 | 5 | 2 | memAdd, memOp |
| backupTip | 38661 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1844 | 4 | 2 | closeNews, showNews |
| fromBand | 1872 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5640 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5640 | 3 | 2 | commit, commitWork |
| skinTip | 38726 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1844 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1871 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1942 | 2 | 2 | autoFold, foldKeys |
| refitT | 849 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 933 | 1 | 2 | openSettings, saveSettings |
| livePending | 1870 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3577 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5640 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12761 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13423 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37359 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 37969 | 1 | 2 | fileSaved, saveText |
| S | 898 | 81 | 1 | openSettings |
| NF | 965 | 46 | 1 | applyNumFmt |
| commaMode | 965 | 30 | 1 | applyNumFmt |
| engineReady | 3577 | 11 | 1 | startEngine |
| ansNos | 1702 | 10 | 1 | setAnsNos |
| PRO | 1244 | 6 | 1 | proChanged |
| dualKeys | 2362 | 6 | 1 | applyDualKeys |
| keysFolded | 2406 | 6 | 1 | foldKeys |
| rpnKeys | 2317 | 5 | 1 | buildKeypad |
| histTouching | 1885 | 4 | 1 | histTouchEnd |
| digitsSeen | 28949 | 4 | 1 | digitsMark |
| histReveal | 1875 | 3 | 1 | revealHistLine |
| pinch | 2002 | 3 | 1 | bindPinch |
| engineName | 36873 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1870 | 2 | 1 | showPreview |
| progEl | 2534 | 2 | 1 | progBand |
| rpnEl | 2734 | 2 | 1 | rpnPaint |
| previewTimer | 3577 | 2 | 1 | exprChanged |
| busyTimer | 5640 | 2 | 1 | commitWork |
| flashTimer | 6004 | 2 | 1 | flashRecorded |
| iRad | 15783 | 2 | 1 | computeCurveSolid |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 337 | 1 | — | 0020-helpers.js |
| trf | 340 | 1 | — | 0020-helpers.js |
| vibrate | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 379 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 384 | 7 | toastTimer | 0020-helpers.js |
| copyText | 393 | 4 | — | 0020-helpers.js |
| openUrl | 397 | 4 | — | 0020-helpers.js |
| manualLang | 411 | 1 | — | 0020-helpers.js |
| manualUrl | 412 | 1 | — | 0020-helpers.js |
| manualPdf | 413 | 1 | — | 0020-helpers.js |
| loadManual | 414 | 11 | — | 0020-helpers.js |
| openManualWeb | 426 | 4 | — | 0020-helpers.js |
| openManual | 431 | 13 | — | 0020-helpers.js |
| renderManual | 444 | 33 | — | 0020-helpers.js |
| manualGo | 477 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 535 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 585 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 827 | 1 | — | 0040-settings.js |
| clampText | 828 | 1 | — | 0040-settings.js |
| textFactor | 829 | 1 | — | 0040-settings.js |
| textScale | 830 | 1 | — | 0040-settings.js |
| histScale | 831 | 1 | — | 0040-settings.js |
| wrapMode | 839 | 1 | — | 0040-settings.js |
| wrapChars | 840 | 1 | — | 0040-settings.js |
| applyWrap | 841 | 5 | — | 0040-settings.js |
| applyTextSize | 850 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 866 | 5 | refitT | 0040-settings.js |
| setTextFactor | 873 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 947 | 4 | — | 0050-number-format.js |
| localeFormat | 954 | 11 | — | 0050-number-format.js |
| groupLike | 972 | 14 | — | 0050-number-format.js |
| applyNumFmt | 987 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1019 | 14 | — | 0050-number-format.js |
| isDigit | 1033 | 1 | — | 0050-number-format.js |
| ungroupDots | 1039 | 5 | — | 0050-number-format.js |
| unApart | 1047 | 1 | — | 0050-number-format.js |
| toInternal | 1048 | 12 | — | 0050-number-format.js |
| basedPoint | 1061 | 1 | — | 0050-number-format.js |
| toDisplay | 1066 | 1 | — | 0050-number-format.js |
| answerDisplay | 1068 | 1 | — | 0050-number-format.js |
| withSigns | 1069 | 7 | — | 0050-number-format.js |
| displayed | 1076 | 8 | — | 0050-number-format.js |
| mathSource | 1101 | 13 | — | 0050-number-format.js |
| commaMath | 1115 | 17 | — | 0050-number-format.js |
| decSign | 1133 | 1 | — | 0050-number-format.js |
| digitSpaces | 1145 | 27 | — | 0050-number-format.js |
| groupedRun | 1175 | 11 | — | 0050-number-format.js |
| barsProblem | 1189 | 5 | — | 0050-number-format.js |
| formatProblem | 1195 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1245 | 8 | — | 0060-pro.js |
| proOffered | 1253 | 1 | — | 0060-pro.js |
| hasPro | 1254 | 1 | — | 0060-pro.js |
| proGate | 1325 | 6 | — | 0060-pro.js |
| maxPrecision | 1331 | 1 | — | 0060-pro.js |
| try3dLeft | 1341 | 4 | — | 0060-pro.js |
| can3d | 1345 | 1 | — | 0060-pro.js |
| may3d | 1347 | 1 | — | 0060-pro.js |
| open3dOk | 1349 | 6 | — | 0060-pro.js |
| startTry3d | 1355 | 6 | — | 0060-pro.js |
| endTry3d | 1362 | 7 | — | 0060-pro.js |
| showTry3d | 1369 | 1 | — | 0060-pro.js |
| trycadLeft | 1374 | 1 | — | 0060-pro.js |
| trycadMark | 1378 | 1 | — | 0060-pro.js |
| trycadWasOn | 1379 | 1 | — | 0060-pro.js |
| cadOk | 1380 | 12 | — | 0060-pro.js |
| endTrycad | 1392 | 6 | — | 0060-pro.js |
| left3d | 1400 | 6 | — | 0060-pro.js |
| reviewApi | 1430 | 4 | — | 0060-pro.js |
| reviewRec | 1434 | 1 | — | 0060-pro.js |
| installTime | 1442 | 6 | — | 0060-pro.js |
| reviewWhy | 1449 | 22 | — | 0060-pro.js |
| reviewMoment | 1472 | 6 | — | 0060-pro.js |
| askReview | 1478 | 6 | — | 0060-pro.js |
| reviewNote | 1484 | 1 | — | 0060-pro.js |
| noteUse | 1490 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1495 | 9 | — | 0060-pro.js |
| reviewDone | 1505 | 7 | — | 0060-pro.js |
| decimalsOnly | 1519 | 1 | — | 0060-pro.js |
| withFraction | 1521 | 1 | — | 0060-pro.js |
| optsFor | 1522 | 4 | — | 0060-pro.js |
| addNotes | 1529 | 4 | — | 0060-pro.js |
| exactBeside | 1536 | 4 | — | 0060-pro.js |
| plainerForms | 1540 | 18 | — | 0060-pro.js |
| engineOpts | 1558 | 7 | — | 0060-pro.js |
| timeLimit | 1589 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1607 | 14 | — | 0070-history.js |
| histLineCheck | 1649 | 16 | — | 0070-history.js |
| validAnsNo | 1665 | 1 | — | 0070-history.js |
| histNoOf | 1683 | 1 | — | 0070-history.js |
| numberLines | 1686 | 6 | histNo | 0070-history.js |
| ansSkip | 1701 | 1 | — | 0070-history.js |
| setAnsNos | 1710 | 4 | ansNos | 0070-history.js |
| ansOf | 1716 | 13 | — | 0070-history.js |
| ansFollowHistory | 1731 | 9 | — | 0070-history.js |
| ansOfNow | 1741 | 7 | — | 0070-history.js |
| keepAsAns | 1750 | 15 | — | 0070-history.js |
| ansAgain | 1765 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1788 | 6 | — | 0070-history.js |
| ansNowAt | 1795 | 6 | — | 0070-history.js |
| toAsk | 1816 | 1 | — | 0070-history.js |
| askUses | 1817 | 16 | — | 0070-history.js |
| saveHistoryNow | 1834 | 1 | — | 0070-history.js |
| trimHistory | 1837 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1896 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1902 | 1 | — | 0080-elements-1.js |
| histUser | 1903 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1904 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1930 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1945 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1956 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1978 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1984 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2003 | 1 | — | 0080-elements-1.js |
| pinchApply | 2006 | 9 | — | 0080-elements-1.js |
| freezeLong | 2019 | 9 | — | 0080-elements-1.js |
| thawLong | 2028 | 1 | — | 0080-elements-1.js |
| bindPinch | 2029 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2139 | 1 | — | 0080-elements-1.js |
| makeKey | 2178 | 46 | — | 0080-elements-1.js |
| bindPress | 2227 | 25 | — | 0080-elements-1.js |
| openVarPop | 2255 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2267 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2273 | 1 | — | 0080-elements-1.js |
| symPage | 2277 | 23 | — | 0080-elements-1.js |
| symFields | 2301 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2318 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2364 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2387 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2388 | 12 | — | 0080-elements-1.js |
| foldKeys | 2407 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2423 | 35 | — | 0080-elements-1.js |
| setPage | 2458 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2471 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2484 | 9 | — | 0080-elements-1.js |
| progOn | 2504 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2505 | 4 | — | 0080-elements-1.js |
| progType | 2510 | 7 | — | 0080-elements-1.js |
| progInt | 2518 | 5 | — | 0080-elements-1.js |
| progParts | 2523 | 11 | — | 0080-elements-1.js |
| progBand | 2535 | 10 | progEl | 0080-elements-1.js |
| progSave | 2545 | 1 | — | 0080-elements-1.js |
| rpnClean | 2561 | 10 | — | 0080-elements-1.js |
| rpnItem | 2572 | 8 | — | 0080-elements-1.js |
| rpnLine | 2581 | 1 | — | 0080-elements-1.js |
| rpnFill | 2583 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2590 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2597 | 1 | — | 0080-elements-1.js |
| rpnSave | 2599 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2600 | 1 | — | 0080-elements-1.js |
| rpnKey | 2604 | 7 | — | 0080-elements-1.js |
| rpnArg | 2614 | 14 | — | 0080-elements-1.js |
| rpnWork | 2631 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2641 | 1 | — | 0080-elements-1.js |
| rpnTake | 2642 | 16 | — | 0080-elements-1.js |
| rpnOp | 2658 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2683 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2694 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2705 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2711 | 7 | — | 0080-elements-1.js |
| rpnShown | 2722 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2735 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2764 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2767 | 6 | — | 0080-elements-1.js |
| progRefresh | 2774 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2779 | 37 | — | 0080-elements-1.js |
| offerUndo | 2825 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2830 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2848 | 6 | — | 0080-elements-1.js |
| nfOpts | 2858 | 1 | — | 0080-elements-1.js |
| tgt | 2862 | 1 | — | 0080-elements-1.js |
| boxed | 2862 | 1 | — | 0080-elements-1.js |
| targetChanged | 2865 | 1 | — | 0080-elements-1.js |
| boxSelected | 2867 | 1 | — | 0080-elements-1.js |
| stepOver | 2869 | 1 | — | 0080-elements-1.js |
| insert | 2870 | 34 | — | 0080-elements-1.js |
| naturalKey | 2909 | 17 | — | 0080-elements-1.js |
| naturalMove | 2928 | 11 | — | 0080-elements-1.js |
| mlOn | 2947 | 1 | — | 0080-elements-1.js |
| mlSetup | 2958 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2989 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2991 | 1 | — | 0080-elements-1.js |
| mlFromField | 2995 | 22 | — | 0080-elements-1.js |
| mlPlain | 3017 | 5 | — | 0080-elements-1.js |
| mlChanged | 3024 | 9 | — | 0080-elements-1.js |
| mlText | 3033 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3034 | 2 | — | 0080-elements-1.js |
| mlWords | 3037 | 5 | — | 0080-elements-1.js |
| mlInsert | 3043 | 14 | — | 0080-elements-1.js |
| mlAction | 3058 | 8 | — | 0080-elements-1.js |
| action | 3066 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3156 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3275 | 14 | — | 0080-elements-1.js |
| autosize | 3289 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3311 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3318 | 15 | — | 0080-elements-1.js |
| revealX | 3333 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3356 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3391 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3392 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3428 | 1 | — | 0086-key-modes.js |
| kmParen | 3430 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3436 | 5 | — | 0086-key-modes.js |
| kmBuild | 3441 | 12 | — | 0086-key-modes.js |
| firstModes | 3454 | 5 | — | 0086-key-modes.js |
| kmTitle | 3459 | 1 | — | 0086-key-modes.js |
| kmChoose | 3460 | 5 | — | 0086-key-modes.js |
| kmSet | 3465 | 4 | — | 0086-key-modes.js |
| kmSync | 3470 | 23 | — | 0086-key-modes.js |
| kmLeave | 3494 | 1 | — | 0086-key-modes.js |
| focusExpr | 3495 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3509 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3528 | 9 | — | 0090-elements-2.js |
| givenExpr | 3544 | 23 | — | 0090-elements-2.js |
| normalizeField | 3567 | 7 | — | 0090-elements-2.js |
| noteField | 3584 | 9 | — | 0090-elements-2.js |
| stepField | 3593 | 13 | — | 0090-elements-2.js |
| syncTyping | 3608 | 1 | — | 0090-elements-2.js |
| exprChanged | 3609 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3630 | 1 | — | 0090-elements-2.js |
| asRead | 3631 | 1 | — | 0090-elements-2.js |
| treeProblem | 3633 | 23 | — | 0090-elements-2.js |
| isOpen | 3657 | 1 | — | 0090-elements-2.js |
| updateMathView | 3661 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3694 | 9 | — | 0090-elements-2.js |
| mathMarks | 3706 | 9 | — | 0090-elements-2.js |
| naturalSource | 3719 | 8 | — | 0090-elements-2.js |
| revealAt | 3727 | 10 | — | 0090-elements-2.js |
| revealIn | 3738 | 5 | — | 0090-elements-2.js |
| inputNotes | 3789 | 72 | — | 0090-elements-2.js |
| withNotes | 3863 | 10 | — | 0090-elements-2.js |
| previewFor | 3875 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3900 | 9 | — | 0090-elements-2.js |
| previewRefs | 3912 | 9 | — | 0090-elements-2.js |
| stopPreview | 3923 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3924 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3963 | 17 | — | 0090-elements-2.js |
| resultOf | 3982 | 1 | — | 0090-elements-2.js |
| shownText | 3983 | 6 | — | 0090-elements-2.js |
| displayResult | 3989 | 7 | — | 0090-elements-2.js |
| copyResultText | 3998 | 5 | — | 0090-elements-2.js |
| latexOf | 4006 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4040 | 20 | — | 0090-elements-2.js |
| ungroupText | 4062 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4068 | 4 | — | 0090-elements-2.js |
| resultText | 4072 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4083 | 40 | — | 0090-elements-2.js |
| supText | 4136 | 1 | — | 0090-elements-2.js |
| topApprox | 4138 | 13 | — | 0090-elements-2.js |
| answerWords | 4154 | 6 | — | 0090-elements-2.js |
| resultLines | 4161 | 7 | — | 0090-elements-2.js |
| hasUnits | 4169 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4175 | 7 | — | 0090-elements-2.js |
| numberNodes | 4185 | 41 | — | 0090-elements-2.js |
| plainInto | 4227 | 14 | — | 0090-elements-2.js |
| groupText | 4247 | 14 | — | 0090-elements-2.js |
| mathWords | 4265 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4329 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4360 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4397 | 7 | — | 0090-elements-2.js |
| showResult | 4404 | 20 | — | 0090-elements-2.js |
| showReply | 4424 | 1 | — | 0090-elements-2.js |
| fitLines | 4427 | 34 | — | 0090-elements-2.js |
| isMathWord | 4464 | 1 | — | 0090-elements-2.js |
| mathResult | 4467 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4678 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4679 | 6 | — | 0090-elements-2.js |
| argName | 4765 | 8 | — | 0090-elements-2.js |
| argNames | 4773 | 1 | — | 0090-elements-2.js |
| kindText | 4774 | 7 | — | 0090-elements-2.js |
| localMessage | 4783 | 16 | — | 0090-elements-2.js |
| sayable | 4807 | 1 | — | 0090-elements-2.js |
| POLE | 4808 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4809 | 1 | — | 0090-elements-2.js |
| typedCall | 4811 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4815 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4826 | 1 | — | 0100-giac-1.js |
| casKind | 4830 | 4 | — | 0100-giac-1.js |
| lateReply | 4834 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4836 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4849 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4850 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4860 | 7 | — | 0100-giac-1.js |
| casHint | 4868 | 13 | — | 0100-giac-1.js |
| casLoad | 4884 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4888 | 9 | — | 0100-giac-1.js |
| casFailText | 4899 | 1 | — | 0100-giac-1.js |
| casPlain | 4906 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4907 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4912 | 6 | — | 0100-giac-1.js |
| casChecks | 4921 | 1 | — | 0100-giac-1.js |
| casSame | 4922 | 1 | — | 0100-giac-1.js |
| casClose | 4922 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4923 | 1 | — | 0100-giac-1.js |
| casCheck | 4923 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4930 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4960 | 21 | — | 0100-giac-1.js |
| casAngled | 4986 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4992 | 16 | — | 0100-giac-1.js |
| casSigned | 5011 | 9 | — | 0100-giac-1.js |
| casTry | 5021 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5169 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5192 | 64 | — | 0100-giac-1.js |
| whyNone | 5257 | 6 | — | 0100-giac-1.js |
| topArgs | 5264 | 10 | — | 0100-giac-1.js |
| orderNote | 5276 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5279 | 1 | — | 0100-giac-1.js |
| engineForm | 5280 | 1 | — | 0100-giac-1.js |
| exactAgain | 5291 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5302 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5340 | 15 | — | 0100-giac-1.js |
| quantityName | 5355 | 1 | — | 0100-giac-1.js |
| dimText | 5357 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5369 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5379 | 11 | — | 0100-giac-1.js |
| targetOf | 5391 | 19 | — | 0100-giac-1.js |
| dimSum | 5411 | 1 | — | 0100-giac-1.js |
| powersOf | 5412 | 1 | — | 0100-giac-1.js |
| sourceOf | 5414 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5433 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5434 | 1 | — | 0100-giac-1.js |
| otherKind | 5435 | 1 | — | 0100-giac-1.js |
| nearKind | 5438 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5490 | 25 | — | 0100-giac-1.js |
| showPreview | 5523 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5535 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5536 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5537 | 39 | — | 0100-giac-1.js |
| inchHint | 5579 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5593 | 1 | — | 0100-giac-1.js |
| symbolNote | 5596 | 21 | — | 0100-giac-1.js |
| inNote | 5618 | 4 | — | 0100-giac-1.js |
| inchNote | 5622 | 10 | — | 0100-giac-1.js |
| cutMessage | 5633 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5655 | 1 | — | 0100-giac-1.js |
| fieldStep | 5656 | 1 | — | 0100-giac-1.js |
| later | 5657 | 1 | — | 0100-giac-1.js |
| waits | 5658 | 1 | — | 0100-giac-1.js |
| commit | 5679 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5698 | 7 | — | 0100-giac-1.js |
| exactCame | 5708 | 3 | — | 0100-giac-1.js |
| commitWork | 5711 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5996 | 1 | — | 0100-giac-1.js |
| keptStale | 5997 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6001 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6005 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6015 | 12 | — | 0100-giac-1.js |
| keepLine | 6027 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6068 | 20 | — | 0100-giac-1.js |
| releaseKept | 6090 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6122 | 1 | — | 0100-giac-1.js |
| keptCut | 6129 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6180 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6205 | 14 | defCount | 0100-giac-1.js |
| saveArgs | 6237 | 16 | — | 0100-giac-1.js |
| definitionMade | 6253 | 27 | — | 0100-giac-1.js |
| setInput | 6280 | 12 | — | 0100-giac-1.js |
| hasAns | 6298 | 1 | — | 0110-giac-2.js |
| ansResolved | 6299 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6320 | 7 | — | 0110-giac-2.js |
| announce | 6352 | 7 | — | 0110-giac-2.js |
| formBoxes | 6385 | 1 | — | 0110-giac-2.js |
| cfRow | 6387 | 1 | — | 0110-giac-2.js |
| cfCol | 6388 | 1 | — | 0110-giac-2.js |
| cfOp | 6389 | 1 | — | 0110-giac-2.js |
| cfBig | 6390 | 1 | — | 0110-giac-2.js |
| cfT | 6391 | 1 | — | 0110-giac-2.js |
| cfLbl | 6392 | 1 | — | 0110-giac-2.js |
| textWidth | 6492 | 1 | — | 0110-giac-2.js |
| cfTeX | 6494 | 1 | — | 0110-giac-2.js |
| renderTeX | 6495 | 4 | — | 0110-giac-2.js |
| scanBox | 6503 | 11 | — | 0110-giac-2.js |
| boxText | 6515 | 5 | — | 0110-giac-2.js |
| asUnknown | 6523 | 5 | — | 0110-giac-2.js |
| formUnknown | 6531 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6533 | 9 | — | 0110-giac-2.js |
| formVar | 6543 | 5 | — | 0110-giac-2.js |
| formValue | 6548 | 10 | — | 0110-giac-2.js |
| eqNames | 6559 | 4 | — | 0110-giac-2.js |
| countEq | 6563 | 1 | — | 0110-giac-2.js |
| formProblems | 6565 | 36 | — | 0110-giac-2.js |
| formMissing | 6602 | 9 | — | 0110-giac-2.js |
| openForm | 6612 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6735 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6797 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6821 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6871 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6875 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6910 | 7 | — | 0110-giac-2.js |
| showCellPos | 6917 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6922 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6951 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6961 | 1 | — | 0110-giac-2.js |
| buildEquations | 6962 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6996 | 2 | — | 0110-giac-2.js |
| removeEquation | 6998 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7009 | 6 | — | 0110-giac-2.js |
| eqSide | 7016 | 5 | — | 0110-giac-2.js |
| solveExpr | 7021 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7035 | 4 | — | 0110-giac-2.js |
| closeForm | 7039 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7051 | 4 | — | 0110-giac-2.js |
| focusBox | 7058 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7067 | 11 | — | 0110-giac-2.js |
| formEnter | 7081 | 17 | — | 0110-giac-2.js |
| formChanged | 7098 | 68 | — | 0110-giac-2.js |
| revealResult | 7170 | 14 | — | 0110-giac-2.js |
| formInsert | 7185 | 17 | — | 0110-giac-2.js |
| formCalculate | 7202 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7235 | 8 | — | 0110-giac-2.js |
| formRestore | 7243 | 8 | — | 0110-giac-2.js |
| formRemember | 7252 | 19 | — | 0110-giac-2.js |
| keepDraft | 7274 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7279 | 5 | — | 0110-giac-2.js |
| formStep | 7285 | 14 | — | 0110-giac-2.js |
| formClear | 7299 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7310 | 23 | — | 0110-giac-2.js |
| matrixCells | 7334 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7344 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7357 | 8 | — | 0110-giac-2.js |
| tableIn | 7374 | 18 | — | 0110-giac-2.js |
| splitRow | 7392 | 1 | — | 0110-giac-2.js |
| pasteValue | 7408 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7416 | 10 | — | 0110-giac-2.js |
| pastedValues | 7427 | 7 | — | 0110-giac-2.js |
| pastedCells | 7435 | 8 | — | 0110-giac-2.js |
| pasteText | 7445 | 6 | — | 0110-giac-2.js |
| clipApi | 7454 | 1 | — | 0110-giac-2.js |
| clipShow | 7457 | 4 | — | 0110-giac-2.js |
| clipLook | 7461 | 8 | — | 0110-giac-2.js |
| clipPaste | 7469 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7482 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7551 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7560 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7589 | 27 | — | 0110-giac-2.js |
| parseBlock | 7617 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7631 | 21 | — | 0110-giac-2.js |
| formPaste | 7652 | 28 | — | 0110-giac-2.js |
| splitTop | 7682 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7693 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7736 | 9 | — | 0110-giac-2.js |
| hasX | 7751 | 1 | — | 0110-giac-2.js |
| r6 | 7752 | 1 | — | 0110-giac-2.js |
| eqVars | 7753 | 4 | — | 0110-giac-2.js |
| formGraphable | 7757 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7777 | 12 | — | 0110-giac-2.js |
| around | 7789 | 1 | — | 0110-giac-2.js |
| pairText | 7790 | 1 | — | 0110-giac-2.js |
| formGraph | 7791 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7875 | 11 | — | 0120-giac-3.js |
| plotSystem | 7887 | 15 | — | 0120-giac-3.js |
| matrixRows | 7913 | 15 | — | 0120-giac-3.js |
| graphRoute | 7928 | 39 | — | 0120-giac-3.js |
| graphOf | 7967 | 23 | — | 0120-giac-3.js |
| graphLabel | 7991 | 2 | — | 0120-giac-3.js |
| plottable | 7998 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8007 | 1 | — | 0120-giac-3.js |
| beforeClose | 8009 | 4 | — | 0120-giac-3.js |
| selectBox | 8015 | 17 | — | 0120-giac-3.js |
| firstPart | 8034 | 1 | — | 0120-giac-3.js |
| referenceParts | 8048 | 1 | — | 0120-giac-3.js |
| referenceText | 8049 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8050 | 1 | — | 0120-giac-3.js |
| lineRefs | 8052 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8053 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8080 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8102 | 1 | — | 0120-giac-3.js |
| asValue | 8105 | 1 | — | 0120-giac-3.js |
| refsPut | 8107 | 23 | — | 0120-giac-3.js |
| putAns | 8136 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8147 | 1 | — | 0120-giac-3.js |
| isOwnName | 8158 | 1 | — | 0120-giac-3.js |
| ansApart | 8159 | 1 | — | 0120-giac-3.js |
| ansFixed | 8160 | 12 | — | 0120-giac-3.js |
| ansNot | 8172 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8186 | 1 | — | 0120-giac-3.js |
| hasConstant | 8219 | 4 | — | 0120-giac-3.js |
| rowValue | 8224 | 9 | — | 0120-giac-3.js |
| insertText | 8237 | 1 | — | 0120-giac-3.js |
| wrapValue | 8238 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8241 | 7 | — | 0120-giac-3.js |
| roundHowText | 8249 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8255 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8261 | 1 | — | 0120-giac-3.js |
| sureZeros | 8266 | 5 | — | 0120-giac-3.js |
| farFrom | 8272 | 8 | — | 0120-giac-3.js |
| halfUlp | 8281 | 1 | — | 0120-giac-3.js |
| keptValue | 8289 | 10 | — | 0120-giac-3.js |
| applyUnc | 8301 | 1 | — | 0120-giac-3.js |
| settlePM | 8306 | 1 | — | 0120-giac-3.js |
| settleUnc | 8311 | 23 | — | 0120-giac-3.js |
| pmRight | 8351 | 1 | — | 0120-giac-3.js |
| lossKind | 8352 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8367 | 1 | — | 0120-giac-3.js |
| lossFound | 8371 | 18 | — | 0120-giac-3.js |
| settleLoss | 8391 | 35 | — | 0120-giac-3.js |
| lossPreview | 8428 | 6 | — | 0120-giac-3.js |
| decParts | 8436 | 1 | — | 0120-giac-3.js |
| sigDigits | 8438 | 1 | — | 0120-giac-3.js |
| roundSig | 8440 | 1 | — | 0120-giac-3.js |
| decAgree | 8442 | 1 | — | 0120-giac-3.js |
| curPrecision | 8444 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8448 | 1 | — | 0120-giac-3.js |
| ansBack | 8464 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8482 | 1 | — | 0120-giac-3.js |
| bigGet | 8488 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8491 | 1 | — | 0120-giac-3.js |
| bigTried | 8492 | 1 | — | 0120-giac-3.js |
| hpGet | 8493 | 1 | — | 0120-giac-3.js |
| selUnc | 8497 | 5 | — | 0120-giac-3.js |
| lineUsable | 8503 | 1 | — | 0120-giac-3.js |
| refApprox | 8505 | 7 | — | 0120-giac-3.js |
| refineRefs | 8516 | 36 | — | 0120-giac-3.js |
| askExact | 8562 | 8 | — | 0120-giac-3.js |
| askValue | 8570 | 12 | — | 0120-giac-3.js |
| sameAsShown | 8584 | 23 | — | 0120-giac-3.js |
| knowSure | 8609 | 26 | — | 0120-giac-3.js |
| sureRefs | 8636 | 6 | — | 0120-giac-3.js |
| lineAgain | 8647 | 1 | — | 0120-giac-3.js |
| ungrouped | 8648 | 1 | — | 0120-giac-3.js |
| bigExact | 8649 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8690 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8702 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8708 | 4 | — | 0120-giac-3.js |
| insertResult | 8713 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8752 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8761 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8763 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8769 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8770 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8778 | 1 | — | 0120-giac-3.js |
| renderHistory | 8786 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8825 | 4 | — | 0120-giac-3.js |
| drawOlder | 8829 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8844 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8848 | 12 | — | 0120-giac-3.js |
| historyItem | 8861 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8924 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8950 | 16 | — | 0120-giac-3.js |
| oneItems | 8973 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8974 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8975 | 11 | — | 0120-giac-3.js |
| oneLines | 8986 | 14 | — | 0120-giac-3.js |
| edgeFade | 9002 | 6 | — | 0120-giac-3.js |
| fadeSel | 9012 | 1 | — | 0120-giac-3.js |
| fadesIn | 9013 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9026 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9038 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9069 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9121 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9122 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9130 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9165 | 1 | — | 0120-giac-3.js |
| historyMenu | 9166 | 93 | — | 0120-giac-3.js |
| functionOfX | 9262 | 8 | — | 0120-giac-3.js |
| outerParens | 9271 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9290 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9349 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9359 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9369 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9382 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9387 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9399 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9401 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9414 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9417 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9437 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9443 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9444 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9451 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9481 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9482 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9486 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9504 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9622 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9669 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9860 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9922 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9957 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9978 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11092 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11106 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11109 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11115 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11116 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11133 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11137 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11138 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11150 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11160 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11222 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11262 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11395 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11437 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11444 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11445 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11457 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11458 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11459 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11460 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11466 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11492 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11506 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11513 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11529 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11598 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11640 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11649 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11658 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11667 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11677 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11693 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11701 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11707 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11723 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11728 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11740 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11741 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11743 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11746 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11752 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11765 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11766 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11768 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11775 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11793 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11804 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11809 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11823 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11839 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11846 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11854 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11855 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11904 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11906 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11953 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11971 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11979 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 12000 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12001 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 12014 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12030 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12064 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12078 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12085 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12086 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12098 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12103 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12264 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12274 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12292 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12301 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12322 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12328 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12349 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12355 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12365 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12380 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12412 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12417 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12456 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12486 | 4 | — | 0150-a-line-of-the.js |
| layers | 12490 | 17 | — | 0150-a-line-of-the.js |
| panel | 12509 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12554 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12629 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12637 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12654 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12705 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12735 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12762 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12767 | 14 | — | 0160-examples.js |
| runStarter | 12781 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12791 | 1 | — | 0160-examples.js |
| useExample | 12933 | 4 | — | 0160-examples.js |
| openExamples | 12937 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12973 | 8 | — | 0170-catalogs.js |
| unitTyped | 12989 | 1 | — | 0170-catalogs.js |
| readCatalog | 12990 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13044 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13052 | 7 | — | 0170-catalogs.js |
| catName | 13100 | 1 | — | 0170-catalogs.js |
| openCatalog | 13262 | 68 | — | 0170-catalogs.js |
| localName | 13335 | 8 | — | 0170-catalogs.js |
| catalogRow | 13343 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13383 | 6 | — | 0170-catalogs.js |
| argSep | 13391 | 1 | — | 0170-catalogs.js |
| syntaxText | 13392 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13403 | 4 | — | 0170-catalogs.js |
| useItem | 13407 | 5 | — | 0170-catalogs.js |
| unitText | 13450 | 5 | — | 0170-catalogs.js |
| loadSugData | 13455 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13462 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13490 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13506 | 15 | — | 0170-catalogs.js |
| unitsIn | 13523 | 14 | — | 0170-catalogs.js |
| unitNote | 13537 | 1 | — | 0170-catalogs.js |
| conversionChips | 13567 | 13 | — | 0170-catalogs.js |
| nameChips | 13582 | 40 | — | 0170-catalogs.js |
| unitCategory | 13623 | 4 | — | 0170-catalogs.js |
| showSuggest | 13627 | 11 | — | 0170-catalogs.js |
| applySuggest | 13639 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13666 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13708 | 62 | — | 0170-catalogs.js |
| argContext | 13776 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13794 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13831 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13863 | 1 | — | 0180-plot.js |
| topParts | 13865 | 12 | — | 0180-plot.js |
| topEquals | 13878 | 9 | — | 0180-plot.js |
| polarText | 13888 | 1 | — | 0180-plot.js |
| lineItems | 13890 | 28 | — | 0180-plot.js |
| equal2dKey | 13922 | 1 | — | 0180-plot.js |
| equal2dFor | 13923 | 9 | — | 0180-plot.js |
| plotItems | 13932 | 7 | — | 0180-plot.js |
| itemDefines | 13942 | 1 | — | 0180-plot.js |
| boxKind | 13957 | 1 | — | 0180-plot.js |
| tRange | 13959 | 1 | — | 0180-plot.js |
| sampleCurve | 13961 | 28 | — | 0180-plot.js |
| marchCells | 13991 | 48 | — | 0180-plot.js |
| gridAxis | 14039 | 1 | — | 0180-plot.js |
| computeImplicit | 14041 | 50 | — | 0180-plot.js |
| implicitWindow | 14092 | 8 | — | 0180-plot.js |
| shownExpr | 14103 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14115 | 1 | — | 0190-sliders.js |
| fkLetters | 14118 | 4 | — | 0190-sliders.js |
| sliderLetters | 14122 | 10 | — | 0190-sliders.js |
| withSliders | 14133 | 4 | — | 0190-sliders.js |
| sliderOf | 14140 | 9 | — | 0190-sliders.js |
| sliderSet | 14149 | 5 | — | 0190-sliders.js |
| sliderValues | 14154 | 5 | — | 0190-sliders.js |
| sliderShown | 14159 | 1 | — | 0190-sliders.js |
| sliderBox | 14162 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14290 | 22 | — | 0190-sliders.js |
| sliderGif | 14314 | 39 | — | 0190-sliders.js |
| frameWithBand | 14354 | 12 | — | 0190-sliders.js |
| closedCurve | 14368 | 6 | — | 0190-sliders.js |
| selfCrossings | 14380 | 35 | — | 0190-sliders.js |
| crossesItself | 14415 | 40 | — | 0190-sliders.js |
| polarCover | 14464 | 42 | — | 0190-sliders.js |
| overlapShare | 14506 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14546 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14577 | 1 | — | 0190-sliders.js |
| curveValue | 14578 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14599 | 23 | — | 0190-sliders.js |
| computeCurves | 14622 | 12 | — | 0190-sliders.js |
| curvesBox | 14635 | 8 | — | 0190-sliders.js |
| drawCurves | 14643 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14663 | 10 | — | 0190-sliders.js |
| openPlot | 14673 | 213 | — | 0190-sliders.js |
| openPlotWith | 14894 | 30 | — | 0190-sliders.js |
| askEngine | 14929 | 4 | — | 0190-sliders.js |
| askNumber | 14938 | 4 | — | 0190-sliders.js |
| askText | 14944 | 1 | — | 0190-sliders.js |
| withoutC | 14948 | 8 | — | 0190-sliders.js |
| applyPending | 14957 | 45 | — | 0190-sliders.js |
| compute | 15002 | 98 | — | 0190-sliders.js |
| autoView | 15100 | 50 | — | 0190-sliders.js |
| ctlRoom | 15151 | 4 | — | 0190-sliders.js |
| withoutRoom | 15156 | 5 | — | 0190-sliders.js |
| gifRoom | 15162 | 5 | — | 0190-sliders.js |
| niceStep | 15167 | 6 | — | 0190-sliders.js |
| fmt | 15174 | 7 | — | 0190-sliders.js |
| gridValues | 15183 | 8 | — | 0190-sliders.js |
| viewOk | 15192 | 4 | — | 0190-sliders.js |
| draw | 15196 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15307 | 27 | — | 0190-sliders.js |
| shortValue | 15336 | 10 | — | 0190-sliders.js |
| zoom | 15346 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15377 | 134 | — | 0190-sliders.js |
| showPoint | 15511 | 22 | — | 0190-sliders.js |
| setItems | 15534 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15566 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15614 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15615 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15620 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15636 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15640 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15641 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15656 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15685 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15695 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15720 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15781 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15786 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15787 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15789 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15793 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15804 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15815 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15825 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15851 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15869 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15893 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15905 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15914 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15917 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15919 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15927 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15947 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15970 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15978 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15980 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15994 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16020 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16022 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16028 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16043 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16051 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16053 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16073 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16096 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16102 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16109 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16131 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16162 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16168 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16178 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16210 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16230 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16232 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16242 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16260 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16268 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16275 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16292 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16304 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16317 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16319 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16324 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16330 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16331 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16333 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16334 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16341 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16351 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16359 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16411 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16416 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16424 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16439 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16471 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16540 | 65 | — | 0230-area.js |
| syncAreaBox | 16606 | 8 | — | 0230-area.js |
| setAreaOpen | 16616 | 11 | — | 0230-area.js |
| revToggled | 16629 | 11 | — | 0230-area.js |
| revFailed | 16648 | 6 | — | 0230-area.js |
| revLit | 16654 | 1 | — | 0230-area.js |
| revTo3d | 16655 | 25 | — | 0230-area.js |
| revHint | 16682 | 13 | — | 0230-area.js |
| revReady | 16697 | 7 | — | 0230-area.js |
| buildShapes | 16708 | 27 | — | 0230-area.js |
| buildShapes2d | 16735 | 1 | — | 0230-area.js |
| drawShape2d | 16738 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16750 | 23 | — | 0230-area.js |
| areaG | 16773 | 1 | — | 0230-area.js |
| areaTyped | 16777 | 1 | — | 0230-area.js |
| areaPairChanged | 16778 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16850 | 16 | — | 0230-area.js |
| findCrossings | 16870 | 44 | — | 0230-area.js |
| crossingsOver | 16917 | 12 | — | 0230-area.js |
| niceNumber | 16931 | 14 | — | 0230-area.js |
| short | 16945 | 1 | — | 0230-area.js |
| splitRoots | 16947 | 8 | — | 0230-area.js |
| computeArea | 16958 | 12 | — | 0230-area.js |
| areaNotDrawn | 16971 | 10 | — | 0230-area.js |
| areaKey | 16982 | 4 | — | 0230-area.js |
| showAreaMode | 16986 | 7 | — | 0230-area.js |
| setAreaMode | 16993 | 11 | — | 0230-area.js |
| revealArea | 17005 | 9 | — | 0230-area.js |
| computeAreaOnly | 17015 | 95 | — | 0230-area.js |
| seriesY | 17112 | 11 | — | 0230-area.js |
| drawArea | 17123 | 88 | — | 0230-area.js |
| fmtK | 17212 | 5 | — | 0230-area.js |
| revState | 17218 | 4 | — | 0230-area.js |
| revUndoable | 17222 | 12 | — | 0230-area.js |
| revRestore | 17234 | 7 | — | 0230-area.js |
| revOpen | 17242 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17261 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17262 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17264 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17269 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17281 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17284 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17297 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17312 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17361 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17368 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17375 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17386 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17409 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17430 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17444 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17454 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17458 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17513 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17515 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17661 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17688 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17779 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17925 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17957 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17970 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17986 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17987 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17989 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18001 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18014 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18021 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18025 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18036 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18242 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18259 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18425 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18443 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18446 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18470 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18490 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18497 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18522 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18535 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18601 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18714 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18749 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18762 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18792 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18814 | 1 | — | 0260-volume.js |
| shapeTo3d | 18816 | 7 | — | 0260-volume.js |
| buildVolume3d | 18823 | 146 | — | 0260-volume.js |
| volumeAuto | 18971 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18983 | 7 | — | 0260-volume.js |
| drawSphere | 18992 | 26 | — | 0260-volume.js |
| clearVolume | 19019 | 8 | — | 0260-volume.js |
| setVolumeShade | 19029 | 15 | — | 0260-volume.js |
| solidNow | 19052 | 7 | — | 0260-volume.js |
| showSolidValues | 19059 | 17 | — | 0260-volume.js |
| solidRefresh | 19077 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19082 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19089 | 30 | — | 0260-volume.js |
| volumeSetup | 19120 | 10 | — | 0260-volume.js |
| realRegion | 19140 | 10 | — | 0260-volume.js |
| findRealRegion | 19150 | 58 | — | 0260-volume.js |
| signChanges | 19209 | 9 | — | 0260-volume.js |
| polar | 19218 | 1 | — | 0260-volume.js |
| regionExpr | 19221 | 6 | — | 0260-volume.js |
| regionNumeric | 19229 | 10 | — | 0260-volume.js |
| regionDigits | 19240 | 1 | — | 0260-volume.js |
| regionExact | 19246 | 1 | — | 0260-volume.js |
| regionIntegral | 19249 | 8 | — | 0260-volume.js |
| aboutValue | 19258 | 1 | — | 0260-volume.js |
| computeVolume | 19261 | 32 | — | 0260-volume.js |
| encOffer | 19296 | 9 | — | 0260-volume.js |
| computeSurface | 19307 | 71 | — | 0260-volume.js |
| encD | 19401 | 1 | — | 0260-volume.js |
| encGrid | 19403 | 5 | — | 0260-volume.js |
| encParts | 19409 | 22 | — | 0260-volume.js |
| encEdge | 19433 | 14 | — | 0260-volume.js |
| nearSimples | 19448 | 12 | — | 0260-volume.js |
| nearSimple | 19460 | 1 | — | 0260-volume.js |
| shiftSq | 19462 | 1 | — | 0260-volume.js |
| encValues | 19464 | 1 | — | 0260-volume.js |
| encRound | 19466 | 39 | — | 0260-volume.js |
| encRect | 19507 | 33 | — | 0260-volume.js |
| encSum | 19542 | 28 | — | 0260-volume.js |
| encNumeric | 19572 | 6 | — | 0260-volume.js |
| encText | 19579 | 12 | — | 0260-volume.js |
| encExpr | 19593 | 13 | — | 0260-volume.js |
| encIntegral | 19608 | 20 | — | 0260-volume.js |
| encRegion | 19631 | 34 | — | 0260-volume.js |
| computeEnclosed | 19666 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19756 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19757 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19770 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19782 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19803 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19805 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19905 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19978 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19995 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19995 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19997 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20005 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20020 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20028 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20034 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20069 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20079 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20091 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20175 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20181 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20190 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20269 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20271 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20280 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20305 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20336 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20402 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20422 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20435 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20446 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20447 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20453 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20511 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20512 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20512 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20513 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20514 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20515 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20516 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20553 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20567 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20568 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20574 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20598 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20607 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20642 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20649 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20652 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20659 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20677 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20684 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20712 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20719 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20724 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20725 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20915 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20928 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20978 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20986 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21002 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21036 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21054 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21055 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21062 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21068 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21080 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21085 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21100 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21119 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21140 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21190 | 10 | — | 0290-3d-plot-1.js |
| labText | 21201 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21204 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21205 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21216 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21231 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21236 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21255 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21270 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21299 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21301 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21303 | 1 | — | 0290-3d-plot-1.js |
| digits | 21305 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21315 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21319 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21326 | 29 | — | 0290-3d-plot-1.js |
| digText | 21356 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21365 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21367 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21369 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21373 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21385 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21465 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21474 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21490 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21497 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21670 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21697 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21726 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21747 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21759 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21772 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21785 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21843 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21846 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21875 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21953 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21984 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22025 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22070 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22077 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22083 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22092 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22097 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22103 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22104 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22105 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22109 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22110 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22111 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22119 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22171 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22195 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22252 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22282 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22315 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22339 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22346 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22405 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22412 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22623 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22642 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22685 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22688 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22689 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22691 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22695 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22701 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22816 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22865 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22885 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23020 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23033 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23090 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23211 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23376 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23419 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23620 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23641 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23643 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23654 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23673 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23704 | 1 | — | 0310-3d-plot-3.js |
| pp | 23706 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23709 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23716 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23726 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23733 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23771 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23811 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23819 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23826 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23856 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23858 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23865 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23882 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23896 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23971 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24086 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24156 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24185 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24238 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24263 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24322 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24334 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24586 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24590 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25377 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25390 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25411 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25442 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25662 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25663 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25665 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25674 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25675 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25677 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25680 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25681 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25687 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25698 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25699 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25712 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25745 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25759 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25779 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25802 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25826 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25846 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25863 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25868 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25874 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25888 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25889 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25906 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25932 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25943 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25967 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25980 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26007 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26550 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26556 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26560 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26561 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26562 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26568 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26587 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26645 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26649 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26655 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26663 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26676 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26881 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26938 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26941 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26944 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26945 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26946 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26972 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26979 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26991 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27000 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27020 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27043 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27049 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27053 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27072 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27110 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27154 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27188 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27190 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27191 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27197 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27199 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27211 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27224 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27236 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27247 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27266 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27279 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27301 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27308 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27320 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27325 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27370 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27398 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27413 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27461 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27709 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27734 | 14 | — | 0380-user-definitions.js |
| noteNames | 27749 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27768 | 8 | — | 0380-user-definitions.js |
| noArgument | 27777 | 1 | — | 0380-user-definitions.js |
| savedForm | 27779 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27784 | 30 | — | 0380-user-definitions.js |
| renameDef | 27818 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27829 | 5 | — | 0380-user-definitions.js |
| defsNow | 27835 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27841 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27857 | 1 | — | 0380-user-definitions.js |
| openDefs | 27858 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28013 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28021 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28040 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28068 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28078 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28079 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28088 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28099 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28109 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28153 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28174 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28186 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28199 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28212 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28213 | 28 | — | 0400-history-search-selection.js |
| selKey | 28246 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28247 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28271 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28296 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28304 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28333 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28341 | 12 | — | 0400-history-search-selection.js |
| selMore | 28353 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28426 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28431 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28443 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28444 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28460 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28469 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28499 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28513 | 7 | — | 0410-memory-keys.js |
| showMemory | 28520 | 10 | — | 0410-memory-keys.js |
| memOp | 28536 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28555 | 1 | — | 0410-memory-keys.js |
| memRecall | 28564 | 3 | — | 0410-memory-keys.js |
| memAdd | 28569 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28639 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28653 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28670 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28675 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28692 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28702 | 5 | — | 0420-what-is-new.js |
| CARDS | 28709 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28717 | 5 | — | 0420-what-is-new.js |
| closeNews | 28724 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28725 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28769 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28792 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28793 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28796 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28807 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28809 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28838 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28848 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28853 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28862 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28912 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28914 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28930 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28940 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28950 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28958 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28960 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28981 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29003 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29021 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29030 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29047 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29050 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29056 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29065 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29075 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29086 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29111 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29115 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29122 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29143 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29144 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29158 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29164 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29170 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29185 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29289 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29296 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29324 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29330 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29339 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29346 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29353 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29355 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29361 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29366 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29371 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29372 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29373 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29382 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29387 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29398 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29405 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29429 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29432 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29449 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29480 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29487 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29490 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29493 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29497 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29508 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29527 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29749 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29766 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29768 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29776 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29780 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29787 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29796 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29803 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29810 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 29833 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29834 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29838 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29850 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29864 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29926 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29959 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30046 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30059 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30096 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30098 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30100 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30103 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30110 | 1 | — | 0440-everyday-calculations.js |
| grown | 30113 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30115 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30194 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30196 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30235 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30242 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30244 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30245 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30247 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30247 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30249 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30251 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30254 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30258 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30258 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30260 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30261 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30262 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30264 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30266 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30279 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30283 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30284 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30288 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30347 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30357 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30367 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30465 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30539 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30588 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30665 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30709 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30719 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30779 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30786 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30788 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30808 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30809 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30810 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30812 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30815 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30816 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30862 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30877 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30881 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30887 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30893 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30940 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30956 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30958 | 5 | — | 0460-statistics-1.js |
| statNum | 30964 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30979 | 5 | — | 0460-statistics-1.js |
| statVal | 30988 | 4 | — | 0460-statistics-1.js |
| statPlain | 31000 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31011 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31023 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31035 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31048 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31055 | 4 | — | 0460-statistics-1.js |
| statMedian | 31065 | 1 | — | 0460-statistics-1.js |
| statSum | 31069 | 5 | — | 0460-statistics-1.js |
| statOne | 31075 | 17 | — | 0460-statistics-1.js |
| allSame | 31095 | 1 | — | 0460-statistics-1.js |
| statLine | 31098 | 17 | — | 0460-statistics-1.js |
| statR2 | 31117 | 10 | — | 0460-statistics-1.js |
| statModels | 31128 | 107 | — | 0460-statistics-1.js |
| NOTE_EX | 31248 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31262 | 1 | — | 0460-statistics-1.js |
| notePut | 31263 | 1 | — | 0460-statistics-1.js |
| noteSum | 31264 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31265 | 21 | — | 0460-statistics-1.js |
| slipKey | 31314 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31316 | 155 | — | 0460-statistics-1.js |
| importDecode | 31486 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31504 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31525 | 7 | — | 0460-statistics-1.js |
| importParse | 31533 | 33 | — | 0460-statistics-1.js |
| importFailText | 31566 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31579 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31594 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31670 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31694 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31700 | 2 | — | 0460-statistics-1.js |
| noteWord | 31704 | 1 | — | 0460-statistics-1.js |
| noteUses | 31706 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31720 | 684 | statImport | 0460-statistics-1.js |
| statLgamma | 32409 | 9 | — | 0470-statistics-2.js |
| DISTS | 32419 | 7 | — | 0470-statistics-2.js |
| distCheck | 32428 | 7 | — | 0470-statistics-2.js |
| distPdf | 32436 | 14 | — | 0470-statistics-2.js |
| distMoments | 32471 | 7 | — | 0470-statistics-2.js |
| distRange | 32478 | 8 | — | 0470-statistics-2.js |
| distExpr | 32492 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32509 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32552 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32580 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32596 | 8 | — | 0470-statistics-2.js |
| tickNum | 32604 | 1 | — | 0470-statistics-2.js |
| binStep | 32608 | 10 | — | 0470-statistics-2.js |
| statPoly | 32619 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32640 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32642 | 1 | — | 0470-statistics-2.js |
| statsNow | 32648 | 1 | — | 0470-statistics-2.js |
| statsWith | 32655 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32667 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32690 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32704 | 747 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33455 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33461 | 5 | — | 0470-statistics-2.js |
| unitKind | 33476 | 1 | — | 0470-statistics-2.js |
| convUnits | 33479 | 1 | — | 0470-statistics-2.js |
| unitShort | 33481 | 1 | — | 0470-statistics-2.js |
| unitName | 33483 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33485 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33486 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33488 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33490 | 4 | — | 0470-statistics-2.js |
| plainText | 33500 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33502 | 6 | — | 0470-statistics-2.js |
| currencySign | 33509 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33516 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33518 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33521 | 1 | — | 0470-statistics-2.js |
| unitParts | 33523 | 12 | — | 0470-statistics-2.js |
| unitWords | 33536 | 1 | — | 0470-statistics-2.js |
| unitFind | 33538 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33560 | 33 | — | 0470-statistics-2.js |
| openConverter | 33595 | 5 | — | 0470-statistics-2.js |
| convertPane | 33607 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33614 | 256 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34076 | 1 | — | 0480-tools-1.js |
| toolMatches | 34077 | 6 | — | 0480-tools-1.js |
| toolTexts | 34088 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34101 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34110 | 4 | — | 0480-tools-1.js |
| toolMoment | 34119 | 1 | — | 0480-tools-1.js |
| toolCopy | 34120 | 1 | — | 0480-tools-1.js |
| toolKeep | 34121 | 1 | — | 0480-tools-1.js |
| toolMemo | 34123 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34124 | 1 | — | 0480-tools-1.js |
| itApi | 34125 | 8 | — | 0480-tools-1.js |
| loadCAD | 34134 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34140 | 4 | — | 0480-tools-1.js |
| cadApi | 34144 | 12 | — | 0480-tools-1.js |
| openCAD | 34156 | 4 | — | 0480-tools-1.js |
| pickCad | 34162 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34187 | 8 | — | 0480-tools-1.js |
| cadArrived | 34195 | 26 | — | 0480-tools-1.js |
| loadAR | 34222 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34225 | 4 | — | 0480-tools-1.js |
| arApi | 34231 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34238 | 3 | — | 0480-tools-1.js |
| loadTech | 34244 | 4 | — | 0480-tools-1.js |
| jsonOf | 34248 | 1 | — | 0480-tools-1.js |
| techApi | 34249 | 23 | — | 0480-tools-1.js |
| openTech | 34272 | 3 | — | 0480-tools-1.js |
| openToolLine | 34276 | 1 | — | 0480-tools-1.js |
| itKindOf | 34281 | 17 | — | 0480-tools-1.js |
| itWork | 34298 | 4 | — | 0480-tools-1.js |
| itPreview | 34303 | 8 | — | 0480-tools-1.js |
| itCommit | 34312 | 13 | — | 0480-tools-1.js |
| updateItBand | 34328 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34344 | 3 | — | 0480-tools-1.js |
| useTool | 34347 | 11 | — | 0480-tools-1.js |
| toolRow | 34358 | 5 | — | 0480-tools-1.js |
| openTools | 34363 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34429 | 2 | — | 0480-tools-1.js |
| PV | 34432 | 23 | — | 0480-tools-1.js |
| PHYS | 34457 | 146 | — | 0480-tools-1.js |
| sigDigits | 34604 | 8 | — | 0480-tools-1.js |
| sigRound | 34616 | 16 | — | 0480-tools-1.js |
| unitShow | 34633 | 1 | — | 0480-tools-1.js |
| supNum | 34634 | 1 | — | 0480-tools-1.js |
| unitDim | 34637 | 8 | — | 0480-tools-1.js |
| closedExpr | 34648 | 1 | — | 0480-tools-1.js |
| physValue | 34649 | 16 | — | 0480-tools-1.js |
| physParse | 34666 | 6 | — | 0480-tools-1.js |
| physAsk | 34685 | 1 | — | 0480-tools-1.js |
| physGate | 34687 | 21 | — | 0480-tools-1.js |
| physSolve | 34708 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34760 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34957 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34958 | 1 | — | 0480-tools-1.js |
| prRng | 34961 | 5 | — | 0480-tools-1.js |
| prGcd | 34966 | 1 | — | 0480-tools-1.js |
| prQ | 34967 | 1 | — | 0480-tools-1.js |
| prQtext | 34968 | 1 | — | 0480-tools-1.js |
| prPoly | 34971 | 9 | — | 0480-tools-1.js |
| prMake | 34981 | 75 | — | 0480-tools-1.js |
| prSteps | 35057 | 1 | — | 0480-tools-1.js |
| prAsk | 35058 | 6 | — | 0480-tools-1.js |
| prAnswer | 35065 | 8 | — | 0480-tools-1.js |
| prParts | 35074 | 7 | — | 0480-tools-1.js |
| prJudge | 35082 | 23 | — | 0480-tools-1.js |
| prHint | 35106 | 11 | — | 0480-tools-1.js |
| prRedo | 35117 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35118 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35119 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35123 | 2 | — | 0480-tools-1.js |
| prIsIT | 35125 | 1 | — | 0480-tools-1.js |
| prSub | 35126 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35127 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35128 | 76 | — | 0480-tools-1.js |
| prAskIT | 35204 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35230 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35242 | 18 | — | 0480-tools-1.js |
| prHintIT | 35261 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35289 | 32 | — | 0480-tools-1.js |
| itGoName | 35437 | 6 | — | 0490-tools-2.js |
| itGo | 35443 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35448 | 23 | — | 0490-tools-2.js |
| openITIndex | 35471 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35485 | 13 | — | 0490-tools-2.js |
| prPrint | 35498 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35508 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35618 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35702 | 1 | — | 0490-tools-2.js |
| cardOf | 35711 | 1 | — | 0490-tools-2.js |
| levelName | 35712 | 1 | — | 0490-tools-2.js |
| openLearn | 35713 | 30 | — | 0490-tools-2.js |
| cardGraph | 35744 | 37 | — | 0490-tools-2.js |
| cardExample | 35785 | 18 | — | 0490-tools-2.js |
| cardSection | 35803 | 1 | — | 0490-tools-2.js |
| symLearned | 35820 | 1 | — | 0490-tools-2.js |
| symDictInto | 35821 | 25 | — | 0490-tools-2.js |
| symExample | 35850 | 7 | — | 0490-tools-2.js |
| symSlider | 35858 | 28 | — | 0490-tools-2.js |
| openSymCard | 35887 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35914 | 33 | — | 0490-tools-2.js |
| openCard | 35948 | 34 | — | 0490-tools-2.js |
| autoArgs | 35983 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35984 | 27 | — | 0490-tools-2.js |
| keyWhere | 36015 | 8 | — | 0490-tools-2.js |
| howShown | 36023 | 1 | — | 0490-tools-2.js |
| howGo | 36024 | 1 | — | 0490-tools-2.js |
| howRow | 36025 | 9 | — | 0490-tools-2.js |
| cardForLine | 36035 | 24 | — | 0490-tools-2.js |
| cardKeys | 36060 | 1 | — | 0490-tools-2.js |
| cardHow | 36065 | 7 | — | 0490-tools-2.js |
| lsE | 36073 | 1 | — | 0490-tools-2.js |
| lsS | 36074 | 1 | — | 0490-tools-2.js |
| ownText | 36076 | 1 | — | 0490-tools-2.js |
| lessonFill | 36087 | 10 | — | 0490-tools-2.js |
| prHow | 36099 | 1 | — | 0490-tools-2.js |
| unitSheet | 36102 | 10 | — | 0490-tools-2.js |
| newestLine | 36115 | 1 | — | 0490-tools-2.js |
| openToolId | 36116 | 1 | — | 0490-tools-2.js |
| open3dTry | 36117 | 7 | — | 0490-tools-2.js |
| needLine | 36124 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36125 | 36 | — | 0490-tools-2.js |
| openAppCard | 36161 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36180 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36185 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36193 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36205 | 8 | — | 0500-lists.js |
| openLists | 36213 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36237 | 2 | — | 0510-result-actions.js |
| copyActs | 36239 | 1 | — | 0510-result-actions.js |
| valueSheet | 36240 | 6 | — | 0510-result-actions.js |
| resultSheet | 36254 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36267 | 7 | — | 0510-result-actions.js |
| keepResult | 36282 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36292 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36468 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36676 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36718 | 1 | — | 0520-settings.js |
| updateChips | 36719 | 12 | — | 0520-settings.js |
| fitBar | 36739 | 6 | — | 0520-settings.js |
| fitEntry | 36764 | 27 | — | 0520-settings.js |
| fieldInSight | 36793 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36803 | 10 | — | 0520-settings.js |
| precisionOther | 36814 | 6 | — | 0520-settings.js |
| cycle | 36820 | 7 | — | 0520-settings.js |
| quickNow | 36831 | 1 | — | 0520-settings.js |
| quickSheet | 36832 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36854 | 6 | — | 0520-settings.js |
| saveSettings | 36865 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36883 | 5 | — | 0530-about.js |
| shareApp | 36889 | 6 | — | 0530-about.js |
| sendFeedback | 36897 | 9 | — | 0530-about.js |
| openAbout | 36906 | 51 | — | 0530-about.js |
| loadLicenses | 36958 | 10 | — | 0530-about.js |
| openLicenses | 36968 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36997 | 1 | — | 0540-pro.js |
| proPrompt | 37003 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37040 | 5 | — | 0540-pro.js |
| openTerms | 37048 | 1 | — | 0540-pro.js |
| cautionLine | 37054 | 4 | — | 0540-pro.js |
| joinSentences | 37059 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37064 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37076 | 1 | — | 0540-pro.js |
| PRO_LINE | 37078 | 24 | — | 0540-pro.js |
| PRO_INFO | 37103 | 32 | — | 0540-pro.js |
| proFeatures | 37139 | 7 | — | 0540-pro.js |
| proIco | 37169 | 6 | — | 0540-pro.js |
| freeFeatures | 37176 | 6 | — | 0540-pro.js |
| openPro | 37182 | 7 | — | 0540-pro.js |
| proStrip | 37193 | 18 | — | 0540-pro.js |
| fillPro | 37211 | 78 | — | 0540-pro.js |
| buyPro | 37289 | 4 | — | 0540-pro.js |
| restorePro | 37293 | 5 | — | 0540-pro.js |
| proChanged | 37299 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37315 | 30 | — | 0550-export.js |
| plainNumber | 37350 | 4 | — | 0550-export.js |
| clearHistImport | 37362 | 4 | histImport | 0550-export.js |
| importHistory | 37366 | 6 | histImport | 0550-export.js |
| csvContext | 37387 | 6 | — | 0550-export.js |
| readContext | 37393 | 13 | — | 0550-export.js |
| mapSnapshot | 37406 | 1 | — | 0550-export.js |
| fitFormOk | 37411 | 1 | — | 0550-export.js |
| histArith | 37412 | 1 | — | 0550-export.js |
| histValueOk | 37413 | 1 | — | 0550-export.js |
| saysExact | 37416 | 1 | — | 0550-export.js |
| keptValueOk | 37417 | 1 | — | 0550-export.js |
| histDec | 37425 | 1 | — | 0550-export.js |
| histKindCell | 37433 | 1 | — | 0550-export.js |
| histValueCell | 37441 | 1 | — | 0550-export.js |
| histSolFits | 37444 | 9 | — | 0550-export.js |
| histValueFits | 37456 | 21 | — | 0550-export.js |
| histToolFromFile | 37481 | 15 | — | 0550-export.js |
| exprForm | 37500 | 1 | — | 0550-export.js |
| histKeyExpr | 37501 | 1 | — | 0550-export.js |
| histFromComma | 37503 | 7 | — | 0550-export.js |
| histFromFile | 37514 | 6 | — | 0550-export.js |
| histExprFromFile | 37523 | 4 | — | 0550-export.js |
| histMinute | 37529 | 1 | — | 0550-export.js |
| histFileSame | 37542 | 23 | — | 0550-export.js |
| histAnswerKey | 37568 | 6 | — | 0550-export.js |
| histSameLine | 37577 | 2 | — | 0550-export.js |
| renumberRead | 37583 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37598 | 6 | — | 0550-export.js |
| parseHistoryFile | 37605 | 94 | — | 0550-export.js |
| histCsvKey | 37724 | 1 | — | 0550-export.js |
| readHistoryFile | 37733 | 85 | histPinned | 0550-export.js |
| historyFileText | 37822 | 1 | — | 0550-export.js |
| exportHistory | 37825 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37849 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37854 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37862 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37872 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37878 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37887 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37905 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37935 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37958 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 37970 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 37981 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38019 | 7 | — | 0570-back-pause.js |
| resetKeys | 38030 | 5 | — | 0570-back-pause.js |
| resetSheet | 38035 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38060 | 12 | — | 0570-back-pause.js |
| undoReady | 38074 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38078 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38080 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38083 | 7 | — | 0570-back-pause.js |
| resetAll | 38090 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38120 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38129 | 23 | — | 0570-back-pause.js |
| defsOf | 38152 | 1 | — | 0570-back-pause.js |
| namesGone | 38154 | 10 | — | 0570-back-pause.js |
| putBackLater | 38167 | 7 | — | 0570-back-pause.js |
| lostSheet | 38176 | 10 | — | 0570-back-pause.js |
| resetUndo | 38186 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38247 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38256 | 4 | — | 0570-back-pause.js |
| plainObj | 38260 | 1 | — | 0570-back-pause.js |
| keptInner | 38262 | 1 | — | 0570-back-pause.js |
| nameOk | 38264 | 1 | — | 0570-back-pause.js |
| textOk | 38265 | 1 | — | 0570-back-pause.js |
| defVarOk | 38266 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38267 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38270 | 2 | — | 0570-back-pause.js |
| backupValue | 38273 | 57 | — | 0570-back-pause.js |
| backupCheck | 38333 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38382 | 4 | — | 0570-back-pause.js |
| utf8Size | 38407 | 10 | — | 0570-back-pause.js |
| megabytes | 38417 | 1 | — | 0570-back-pause.js |
| groupedInt | 38418 | 1 | — | 0570-back-pause.js |
| backupOver | 38420 | 35 | — | 0570-back-pause.js |
| backupData | 38456 | 24 | — | 0570-back-pause.js |
| backupExport | 38480 | 31 | — | 0570-back-pause.js |
| backupSaved | 38512 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38526 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38544 | 13 | — | 0570-back-pause.js |
| backupArrived | 38558 | 7 | — | 0570-back-pause.js |
| backupSheet | 38566 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38596 | 1 | — | 0570-back-pause.js |
| defineEach | 38598 | 13 | — | 0570-back-pause.js |
| backupApply | 38611 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38662 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38663 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38696 | 3 | — | 0580-boot.js |
| activeSkin | 38699 | 1 | — | 0580-boot.js |
| skinFace | 38701 | 6 | — | 0580-boot.js |
| openSettingAt | 38708 | 8 | — | 0580-boot.js |
| openThemes | 38717 | 5 | — | 0580-boot.js |
| closeSkinTip | 38727 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38728 | 21 | skinTip | 0580-boot.js |
| tellBars | 38752 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38762 | 7 | — | 0580-boot.js |
| addKeyHint | 38770 | 4 | — | 0580-boot.js |
| syncKeyHints | 38774 | 6 | — | 0580-boot.js |
| fitKeyHints | 38782 | 13 | — | 0580-boot.js |
| applyTheme | 38796 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38827 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38852 | 19 | — | 0580-boot.js |
| chooseLanguage | 38874 | 5 | — | 0580-boot.js |
| langAutoLabel | 38880 | 5 | — | 0580-boot.js |
| langAutoNote | 38885 | 1 | — | 0580-boot.js |
| setLanguage | 38886 | 25 | — | 0580-boot.js |
| boot | 38935 | 29 | — | 0580-boot.js |
| startupMark | 38969 | 8 | — | 0580-boot.js |
| startEngine | 38977 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
